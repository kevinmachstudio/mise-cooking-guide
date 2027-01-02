import { dateKey, shiftDay, weekStart } from "./local-date.js";
import { meals, storedMeal } from "./planner.js";
import { ingredientParts } from "./ingredient-match.js";
import { estimatedNutrition, summarizeMeals } from "./meal-templates.js";
import { escapeText as esc, goalField, goalOf, saveStock, stockItems, stockState, timeFilter, tonightIdeas } from "./meal-ideas.js";

const weekdays = new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric"});
const shortDate = new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"});
const picks = ["garlic-butter-salmon","chicken-katsu-curry","honey-walnut-shrimp","taiwanese-three-cup-chicken",
  "panang-chicken-curry","shrimp-tempura-don","beef-broccoli","lemongrass-chicken","miso-salmon","soboro-don",
  "sesame-shrimp-edamame-bowl","cantonese-chicken-claypot","kung-pao-chicken","hainanese-chicken-rice"];

// Mirror the weekly calendar, including its five recurring lunches, explicit
// empty slots and the extra portions that will be eaten later as leftovers.
export function calendarWeek(date,calendar,lunches,index) {
  const start=weekStart(date);
  const entries=new Map();
  for (let i=0;i<7;i++) {
    for (const meal of Object.keys(meals)) {
      const slot=dateKey(shiftDay(start,i))+"|"+meal;
      const entry=Object.hasOwn(calendar,slot) ? storedMeal(calendar[slot]) :
        meal==="lunch" && lunches[i] ? {id:lunches[i].id,servings:1} : null;
      if (!index.has(entry?.id)) continue;
      const cook=entries.get(entry.leftoverOf);
      const leftover=cook?.id===entry.id && !cook.leftoverOf;
      if (leftover) cook.batch+=entry.servings;
      entries.set(slot,{...entry,leftoverOf:leftover?entry.leftoverOf:null,batch:entry.servings,recipe:index.get(entry.id),meal});
    }
  }
  return entries;
}

function prepIdeas(today,tomorrow,ingredients) {
  const result=[];
  const thaw=new Set();
  for (const {recipe,leftoverOf} of tomorrow) {
    if (leftoverOf) continue;
    for (const {name} of ingredientParts(recipe,ingredients)) {
      if (/\b(?:chicken|pork|beef|turkey|salmon|shrimp|fish|steak|prawns?|cod|scallops?|lamb)\b/i.test(name) &&
        !/\b(?:stock|broth|sauce|powder|dried|oil|paste|cube|fat|seasoning|floss|cooked|canned|bouillon)\b/i.test(name)) {
        thaw.add(name.toLowerCase());
        break;
      }
    }
  }
  if (thaw.size) result.push("If frozen, thaw tomorrow’s "+[...thaw].join(" and ")+" in the fridge");
  for (const {recipe,leftoverOf,batch,servings} of today) {
    if (leftoverOf) {
      result.push("Set aside leftovers for "+recipe.name);
      continue;
    }
    const names=ingredientParts(recipe,ingredients).map(p=>p.name);
    const rice=names.find(n=>/\bcooked\b.*\brice\b/i.test(n));
    const veg=names.find(n=>/\b(cabbage|broccoli|scallions?|carrots?|green onions?|cucumbers?|kale|spinach|bok choy|zucchini|bell peppers?)\b/i.test(n));
    const task=rice ? "Have cooked rice ready" : veg ? "Wash the "+veg.toLowerCase() : "Gather the ingredients";
    result.push(task+" for "+recipe.name);
    if (batch>servings) result.push("Pack the extra "+recipe.name+" for later");
  }
  return [...new Set(result)];
}

function dailySuggestion(planned,ctx,now) {
  const {index,read,triedIds,recipes,ingredients,favoriteIds}=ctx;
  const date=dateKey(now);
  const reviews=read("reviews",{});
  const avoid=new Set([...triedIds(),...planned.map(r=>r.id),...Object.keys(reviews)]);
  const stock=read("inventory",{});
  const offset=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
  const order=picks.map((_,i)=>index.get(picks[(i+offset)%picks.length])).filter(Boolean);
  let ranked=[];
  if (stockState(stock,now).usable) {
    ranked=tonightIdeas({recipes:recipes.filter(r=>!r.web),ingredients,stock,planned,ratings:reviews,favorites:favoriteIds(),today:now})
      .filter(m=>m.use.length || m.hit?.score>=45).map(m=>m.recipe);
  }
  const fresh=[...new Set([...ranked,...order,...recipes])].filter(r=>!avoid.has(r.id));
  if (!fresh.length) return null;
  const prior=read("daily-pick",{});
  return {date,options:fresh,initial:prior.date===date ? Math.max(0,fresh.findIndex(r=>r.id===prior.id)) : 0};
}

function mountToday(root,ctx,now,week,planned) {
  const {index,read,write,notice,icon,dishPhoto,duration,numberLabel,ingredients,weekRecipes}=ctx;
  const key=dateKey(now);
  const nextDay=shiftDay(now,1);
  const nextWeek=nextDay.getDay()===1 ? calendarWeek(nextDay,read("meal-calendar",{}),weekRecipes(),index) : week;
  const dayRows=(date,items)=>Object.keys(meals).map(meal=>items.get(dateKey(date)+"|"+meal)).filter(Boolean);
  const entries=dayRows(now,week);
  const totals=summarizeMeals(entries,index);
  const target=goalOf(read);
  const protein=Math.round(totals.protein);
  const partial=totals.known<totals.count;
  const tasks=prepIdeas(entries,dayRows(nextDay,nextWeek),ingredients);
  const stock=stockState(read("inventory",{}),now);
  const reviews=Object.values(read("reviews",{}));
  const mastered=reviews.filter(v=>v.mastered).length;
  const pick=dailySuggestion(planned,ctx,now);
  const mealRow=([meal,label])=>{
    const entry=week.get(key+"|"+meal);
    const edit=`#plan/pick/${meal}`;
    if (!entry) return `<a class="meal-line empty" href="${edit}"><span class="meal-icon">${icon("plus",19)}</span><span>Add ${label.toLowerCase()}</span>${icon("chevron-right",17)}</a>`;
    const {recipe,servings,batch,leftoverOf}=entry;
    const stats=estimatedNutrition(recipe);
    const meta=[leftoverOf?"Leftovers":recipe.time?duration(recipe.time):"",stats?Math.round(stats[0]*servings)+" g protein":"Protein unknown",
      batch>servings ? "Cook "+numberLabel(batch)+" servings":servings!==1 ? numberLabel(servings)+" servings":""].filter(Boolean);
    return `<div class="meal-line booked"><a href="#recipe/${recipe.id}" data-recipe-portion="${batch}">
        ${dishPhoto(recipe,false,"")}<span><small>${label}</small><strong>${recipe.name}</strong><span class="daily-meta">${meta.join(" · ")}</span></span></a>
      <a class="icon-button" aria-label="Change ${label.toLowerCase()}" href="${edit}">${icon("edit",16)}</a></div>`;
  };
  root.innerHTML=`<div class="daily-intro">
      <div><p class="daily-kicker">${weekdays.format(now)}</p><h1>Today</h1></div>
      <button type="button" class="protein-summary" data-edit-goal aria-label="Edit protein goal, ${protein} of ${target} grams planned">
        <span class="protein-ring" style="--fill:${Math.min(100,protein*100/target)}%">${icon("flame",22)}</span>
        <span><strong>${partial&&!totals.known?"—":protein} <span>/ ${target} g</span></strong><small>${partial?"Est. · "+totals.known+" of "+totals.count+" meals":"Planned protein · est."}</small></span>${icon("edit",15)}
      </button>
    </div>
    <dialog class="goal-dialog" aria-label="Daily protein goal"><form>
      <div class="dialog-head"><h2>Protein goal</h2><button class="icon-button" type="button" data-cancel-goal aria-label="Close">${icon("x",16)}</button></div>
      ${goalField(target)}<p class="daily-meta">Applies to future smart plans. Existing meals stay as scheduled.</p><button class="button dark">Save goal</button>
    </form></dialog>
    <div class="today-grid">
      <section class="day-meals"><div class="daily-line"><h2>Meals</h2>
        <div><a class="button light" href="#plan/groceries">${icon("basket",16)} Groceries</a><a class="button dark" href="#plan/smart">${icon("spark",16)} Plan my week</a></div>
      </div><div class="daily-slots">${Object.entries(meals).map(mealRow).join("")}</div></section>
      <aside class="day-idea" aria-label="Daily suggestion"></aside>
      <section class="day-prep"><div class="daily-line"><h2>Prep list</h2>
        <button type="button" class="text-link" data-add-task>${icon("plus",15)} Add task</button></div>
        <form class="add-task" hidden><input name="task" required maxlength="130" aria-label="Prep task" placeholder="Soak the beans"><button class="button dark">Add</button></form>
        <div class="task-list"></div>
      </section>
      <div class="day-tools">
        <a class="daily-action" href="#today/tonight"><span class="tool-icon">${icon("jar",23)}</span><span><strong>What can I cook tonight?</strong>
          <small>${stock.urgent.length ? esc(stock.urgent.slice(0,2).map(i=>i.name).join(", "))+" · use soon" : stock.past.length ? "Check "+stock.past.length+" past date" + (stock.past.length===1?"":"s") : "Match ingredients and reuse groceries"}</small></span>${icon("chevron-right",18)}</a>
        <a class="daily-action" href="#restaurants/levels"><span class="tool-icon">${icon("whisk",23)}</span><span><strong>Cooking levels</strong>
          <small>${mastered ? mastered+" mastered · " : ""}Skills and personal ratings</small></span>${icon("chevron-right",18)}</a>
      </div>
    </div>`;
  const goal=root.querySelector("dialog");
  root.querySelector("[data-edit-goal]").onclick=()=>goal.showModal();
  goal.querySelector("[data-cancel-goal]").onclick=()=>goal.close();
  goal.onsubmit=e=>{
    e.preventDefault();
    if (!write("protein-goal",Number(e.target.elements.protein.value))) return notice("Could not save goal");
    goal.close();
    mountToday(root,ctx,now,week,planned);
    root.querySelector("[data-edit-goal]").focus();
  };
  const feature=root.querySelector(".day-idea");
  function suggest(i) {
    const recipe=pick.options[i];
    feature.innerHTML=`<a class="feature-image" href="#recipe/${recipe.id}">${dishPhoto(recipe,false,"")}<span>${icon("spark",15)} New to you</span></a>
      <div class="daily-line"><a href="#recipe/${recipe.id}"><h2>${recipe.name}</h2><p class="daily-meta">${[recipe.cuisine,recipe.time&&duration(recipe.time)].filter(Boolean).join(" · ")}</p></a>
        <button class="icon-button" type="button" data-next-idea aria-label="Another suggestion">${icon("refresh",17)}</button>
        <button class="button light" type="button" data-plan-dish="${recipe.id}">${icon("plus",15)} Plan</button></div>`;
    const another=feature.querySelector("[data-next-idea]");
    another.disabled=pick.options.length<2;
    another.onclick=()=>{
      const next=(i+1)%pick.options.length;
      write("daily-pick",{date:key,id:pick.options[next].id});
      suggest(next);
      feature.querySelector("[data-next-idea]").focus({preventScroll:true});
    };
  }
  if (pick) suggest(pick.initial); else feature.innerHTML='<a class="text-link" href="#restaurants/favorites">Revisit your favorites →</a>';
  const box=root.querySelector(".task-list");
  const add=root.querySelector(".add-task");
  const state=read("prep-"+key,{done:[],extra:[]});
  function renderTasks() {
    const all=[...tasks,...state.extra];
    box.innerHTML=all.length ? all.map((text,i)=>`<div><label><input type="checkbox" data-task="${i}" ${state.done.includes(text)?"checked":""}><span>${esc(text)}</span></label>
      ${i>=tasks.length?`<button class="icon-button" type="button" data-remove-task="${i}" aria-label="Remove task">${icon("x",15)}</button>`:""}</div>`).join("") :
      '<p class="daily-meta">Add a meal to see prep and thawing reminders.</p>';
    box.onchange=e=>{
      const text=all[Number(e.target.dataset.task)];
      state.done=state.done.filter(t=>t!==text);
      if (e.target.checked) state.done.push(text);
      saveTasks();
    };
    box.onclick=e=>{
      const button=e.target.closest("[data-remove-task]");
      if (!button) return;
      const text=all[Number(button.dataset.removeTask)];
      state.extra=state.extra.filter(t=>t!==text);
      state.done=state.done.filter(t=>t!==text);
      saveTasks();
      renderTasks();
    };
  }
  function saveTasks() { if (!write("prep-"+key,state)) notice("Could not save prep list"); }
  root.querySelector("[data-add-task]").onclick=()=>{
    add.hidden=!add.hidden;
    if (!add.hidden) add.elements.task.focus();
  };
  add.onsubmit=e=>{
    e.preventDefault();
    const text=add.elements.task.value.trim();
    if (text && ![...tasks,...state.extra].includes(text)) {
      state.extra.push(text);
      saveTasks();
      renderTasks();
    }
    add.reset();
    add.hidden=true;
  };
  renderTasks();
}

function mountTonight(root,ctx,now,planned) {
  const {read,write,notice,icon,recipes,ingredients,favoriteIds,duration,dishPhoto}=ctx;
  let stock=read("inventory",{input:"",assumeStaples:true});
  let mode=location.hash.includes("soon")?"soon":"best";
  root.innerHTML=`<a class="text-link" href="#today">${icon("chevron-left",15)} Today</a>
    <h1>Cook tonight</h1>
    <div class="tonight-grid">
      <section><h2>On hand</h2>
        <form class="stock-add"><label>Ingredients<input name="food" placeholder="Tofu, scallions, eggs" required maxlength="360"></label>
        <label>Use by <small>Optional</small><input type="date" name="date"></label><button class="button dark">Add</button></form>
        <label class="staples-toggle"><input type="checkbox" name="assume" ${stock.assumeStaples!==false?"checked":""}> Assume oil, salt, pepper and sugar</label>
        <div class="stock-list"></div>
      </section>
      <section><div class="daily-line"><h2>Recipe ideas</h2>${timeFilter("tonight-time")}</div>
        <div class="pills tonight-modes"><button data-mode="best">Best match</button><button data-mode="soon">Use soon</button><button data-mode="reuse">Reuse groceries</button></div>
        <p class="daily-meta" role="status" data-match-status></p>
        <div class="tonight-list"></div>
        <button class="button light" type="button" data-more-ideas>More recipes</button>
      </section>
    </div>`;
  const list=root.querySelector(".stock-list");
  const results=root.querySelector(".tonight-list");
  const time=root.querySelector("#tonight-time");
  const assume=root.querySelector("[name=assume]");
  const more=root.querySelector("[data-more-ideas]");
  const form=root.querySelector(".stock-add");
  function suggestions() {
    for (const b of root.querySelectorAll("[data-mode]")) b.setAttribute("aria-pressed",String(mode===b.dataset.mode));
    const {usable,urgent}=stockState(stock,now);
    const matches=tonightIdeas({recipes,ingredients,stock,planned,mode,limit:time.value,ratings:read("reviews",{}),favorites:favoriteIds(),today:now});
    const status=mode==="soon" ? urgent.length ? "Uses items dated today through "+shortDate.format(shiftDay(now,3))+"." : "Add a use-by date within three days to see ideas." :
      mode==="reuse" ? "Shares ingredients with this week’s meals. Check what’s left before cooking." :
      usable ? "Ranked by ingredients on hand. Check quantities in each recipe." : "Add ingredients for closer matches. These ideas use your weekly plan.";
    root.querySelector("[data-match-status]").textContent=status;
    results.innerHTML=matches.length || (mode==="soon" && !urgent.length) ? "" : '<p>No matches. Try a different time or ingredient.</p>';
    let shown=0;
    function showMore() {
      results.insertAdjacentHTML("beforeend",matches.slice(shown,shown+10).map(({recipe:r,use,possibleUse,reuse,hit})=>{
        const detail=[r.time && duration(r.time),hit && hit.have.length+" of "+(hit.have.length+hit.check.length+hit.missing.length)+" on hand"].filter(Boolean).join(" · ");
        const lines=[["Use soon",use],["Use soon if the type matches",possibleUse],["Shared this week",reuse],["Check the type",hit?.check?.filter(n=>!possibleUse.includes(n))],["Still need",hit?.missing],["On hand",hit?.have]].filter(([,items])=>items?.length);
        return `<article class="tonight-result"><a href="#recipe/${r.id}">${dishPhoto(r,true,"")}<span><strong>${r.name}</strong>
          <small>${detail}</small>${lines.length?`<small class="match-note">${lines[0][0]} · ${esc(lines[0][1].slice(0,2).join(", "))}</small>`:""}</span></a>
          <button class="icon-button" data-plan-dish="${r.id}" aria-label="Plan ${r.name}">${icon("plus",17)}</button>
          ${lines.length ? `<details><summary>Ingredients</summary>${lines.map(([label,items])=>`<p><b>${label}</b> · ${esc(items.join(", "))}</p>`).join("")}</details>`:""}</article>`;
      }).join(""));
      shown+=10;
      more.hidden=shown>=matches.length;
    }
    more.onclick=showMore;
    showMore();
  }

  function draw() {
    const {rows,past}=stockState(stock,now);
    list.innerHTML=(past.length ? '<p class="reference">Items past their date are excluded from matches.</p>':"")+
      rows.map(({name,date,soon,past},i)=>`<div><span>${esc(name)}${past||soon?`<small>${past?"Past date":"Use soon"}</small>`:""}</span>
        <input type="date" aria-label="Use by for ${esc(name)}" data-date="${i}" value="${esc(date)}">
        <button class="icon-button" aria-label="Remove ${esc(name)}" data-remove-food="${i}">${icon("x",14)}</button></div>`).join("");
    list.onchange=e=>{
      const row=rows[Number(e.target.dataset.date)];
      save(stock.input,{...stock.dates,[row.key]:e.target.value});
    };
    list.onclick=e=>{
      const remove=e.target.closest("[data-remove-food]");
      if (remove) save(rows.filter((r,i)=>i!==Number(remove.dataset.removeFood)).map(i=>i.name).join(", "),stock.dates);
    };
    suggestions();
  }
  function save(input,dates) {
    const next=saveStock(input,assume.checked,dates);
    if (!write("inventory",next)) { notice("Could not save ingredients"); return; }
    stock=next;
    draw();
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const names=stockItems(form.elements.food.value);
    if (!names.size) return;
    const dates={...stock.dates};
    if (form.elements.date.value) for (const k of names.keys()) dates[k]=form.elements.date.value;
    const items=new Map([...stockItems(stock.input),...names]);
    save([...items.values()].join(", "),dates);
    form.reset();
    form.elements.food.focus();
  };
  assume.onchange=()=>save(stock.input,stock.dates);
  root.querySelector(".tonight-modes").onclick=e=>{
    if (e.target.dataset.mode) { mode=e.target.dataset.mode; suggestions(); }
  };
  time.onchange=suggestions;
  draw();
}

export function showToday(root,ctx,subpage) {
  const now=new Date();
  root.dataset.date=dateKey(now);
  const week=calendarWeek(now,ctx.read("meal-calendar",{}),ctx.weekRecipes(),ctx.index);
  const planned=[...week.values()].map(entry=>entry.recipe);
  if (subpage==="tonight" || subpage==="soon") mountTonight(root,ctx,now,planned);
  else mountToday(root,ctx,now,week,planned);
}
