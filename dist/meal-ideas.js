import { dateKey, shiftDay } from "./local-date.js";
import { ingredientParts, matchInventory, normalizeText, parseInventory, possibleIngredients } from "./ingredient-match.js";
import { estimatedNutrition } from "./meal-templates.js";

export const escapeText = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
export const validGoal = n => Number.isInteger(n) && n >= 60 && n <= 240;
export const goalOf = read => {
  const value = read("protein-goal",160);
  return validGoal(value) ? value : 160;
};
export const goalField = target => `<label class="goal-field">Daily protein goal <span><input type="number" required min="60" max="240" step="1" name="protein" value="${target}" inputmode="numeric"> g</span></label>`;
export const timeFilter = id => `<select id="${id}" aria-label="Total cooking time">
  <option value="">Any time</option>${[15,30,60].map(n=>`<option value="${n}">${n} min or less</option>`).join("")}</select>`;
export const inTime = (r,limit) => !limit || (r.time>0 && r.time<=Number(limit));

export function stockItems(input) {
  const names = new Map();
  for (const name of (input||"").split(/[\n,;+•]+/).map(s=>s.trim()).filter(Boolean)) {
    const key = normalizeText(name);
    if (key) names.set(key,name);
  }
  return names;
}

export function stockState(stock, today = new Date()) {
  const current = dateKey(today);
  const soon = dateKey(shiftDay(today,3));
  const rows = Array.from(stockItems(stock.input), ([key,name])=>{
    const date = Object.hasOwn(stock.dates??{},key) ? stock.dates[key] : "";
    return {key,name,date,past:!!date && date<current,soon:date>=current && date<=soon};
  }).sort((a,b)=>(a.date||"z").localeCompare(b.date||"z"));
  return {
    rows, usable:rows.filter(i=>!i.past).map(i=>i.name).join(", "),
    urgent:rows.filter(i=>i.soon), past:rows.filter(i=>i.past)
  };
}

export function saveStock(input,assumeStaples,dates={}) {
  const keys = stockItems(input);
  return {input,assumeStaples,dates:Object.fromEntries(Object.entries(dates).filter(([key,date])=>keys.has(key) && date))};
}

const staples = new Set(["salt","black pepper","sugar","neutral oil","water"]);
function shared(parts,keys) {
  return [...new Set(parts.filter(p=>p.keys.some(k=>keys.has(k) && !staples.has(k))).map(p=>p.name))];
}

export function shoppingKeys(recipes,ingredients) {
  return new Set(recipes.flatMap(recipe=>ingredientParts(recipe,ingredients).flatMap(p=>p.keys)));
}

export function tonightIdeas({recipes,ingredients,stock,planned,mode,limit,ratings={},favorites=new Set(),today}) {
  const {usable,urgent}=stockState(stock,today);
  const due=parseInventory(urgent.map(s=>s.name).join(", "));
  const checkDue=possibleIngredients(due);
  const weekly=shoppingKeys(planned,ingredients);
  const booked=new Set(planned.map(r=>r.id));
  const candidates=recipes.filter(r=>inTime(r,limit) && !/^(?:how to (?:cut|peel|clean|store|measure)|equipment|freezing )/i.test(r.name));
  const matches=matchInventory(usable,candidates,ingredients,stock.assumeStaples);
  // A grocery overlap is a buying suggestion, never a claim that a food is on hand.
  const matched=new Map(matches.map(m=>[m.recipe,m]));
  const pool=mode==="reuse" || !usable ? candidates : matches.map(m=>m.recipe);
  const results=[];
  for (const recipe of pool) {
    const parts=ingredientParts(recipe,ingredients);
    const use=shared(parts,due);
    const possibleUse=shared(parts,checkDue).filter(name=>!use.includes(name));
    const reuse=shared(parts,weekly);
    if (mode==="soon" && !use.length && !possibleUse.length || mode==="reuse" && (!reuse.length || booked.has(recipe.id))) continue;
    const hit=matched.get(recipe);
    const confidence = hit?.score ?? 0;
    const preference = (favorites.has(recipe.id)?4:0) + (ratings[recipe.id]?.again==="no"?-18:0);
    // Allow sides, sauces and prep basics, but prefer a meal for dinner.
    const main = /\b(?:oil|syrup|seasoning|marinade|paste|dressing|stock|sauce|sugar|flour|powder|butter)$/i.test(recipe.name)
      ? -42 : parts.length>=3 && parts.some(p=>p.weight>1) ? 15 : 0;
    const overlap = Math.min(6,reuse.length)*2 + 12*reuse.length/Math.max(parts.length,1);
    const rank=preference+main+(mode==="reuse" ? overlap*6+confidence/4 :
      confidence + Math.min(10,hit?.explicit??0) + use.length*18 + possibleUse.length*7 + overlap*.4 - (booked.has(recipe.id)?8:0));
    results.push({recipe,use,possibleUse,reuse,hit,rank});
  }
  return results.sort((a,b)=>b.rank-a.rank || (a.recipe.time??Infinity)-(b.recipe.time??Infinity) || a.recipe.name.localeCompare(b.recipe.name));
}

const breakfasts = new Set(["protein-yogurt-oats","black-sesame-berry-oats","turkey-egg-skillet"]);
const sizes = [.5,.75,1,1.25,1.5,1.75,2,2.25];
const labels = ["breakfast","lunch","dinner"];

// Optimize one day at a time. Search real recipes with known nutrition and
// quarter portions. Keep saved meals fixed, even if their nutrition is unknown.
export function smartWeek({dates,index,ingredients,goal,stock={},ratings={},locked={},seed=0}) {
  const eligible=[...index.values()].filter(r=>estimatedNutrition(r) && ratings[r.id]?.again!=="no");
  const used=new Map(), groceries=new Set();
  const parts=new Map(eligible.map(r=>[r.id,ingredientParts(r,ingredients)]));
  const last=new Set();
  return dates.map((date,day)=>{
    const key=dateKey(date);
    const {usable,urgent}=stockState(stock,date);
    const due=parseInventory(urgent.map(s=>s.name).join(", "));
    const have=parseInventory(usable);
    let unknown=0;
    const menu=labels.map(meal=>{
      const current=locked[key+"|"+meal];
      if (current) {
        const stats=estimatedNutrition(index.get(current.id));
        if (!stats) unknown++;
        return [{entry:current,protein:(stats?.[0]??0)*current.servings,bias:0}];
      }
      const list=eligible.filter(r=>breakfasts.has(r.id)===(meal==="breakfast"));
      return list.flatMap((r,i)=>{
        const rows=parts.get(r.id);
        const overlap=shared(rows,groceries).length;
        const rotated=(i+day*3+seed*5+(meal==="dinner"?4:0))%list.length;
        const bias=(used.get(r.id)??0)*5 + (last.has(r.id)?12:0) + rotated*.65 -
          Math.min(overlap,4)*.8 - shared(rows,have).length*1.6 - shared(rows,due).length*6 -
          (ratings[r.id]?.again==="yes"?2:0);
        return sizes.map(servings=>({entry:{id:r.id,servings},protein:estimatedNutrition(r)[0]*servings,
          bias:bias+Math.abs(servings-1)*10}));
      });
    });
    if (menu.some(m=>!m.length)) return null;
    // Reserve a share for unknown meals without adding guesses to the totals.
    const target=goal*(labels.length-unknown)/labels.length;
    let best=Infinity, chosen;
    for (const am of menu[0]) for (const noon of menu[1]) for (const pm of menu[2]) {
      const delta=am.protein+noon.protein+pm.protein-target;
      const cost=(delta<0 ? 25-delta*6 : delta*1.65) + am.bias+noon.bias+pm.bias +
        (noon.entry.id===pm.entry.id ? 32 : 0);
      if (cost<best) { best=cost; chosen=[am.entry,noon.entry,pm.entry]; }
    }
    last.clear();
    for (const {id} of chosen) {
      used.set(id,(used.get(id)??0)+1);
      last.add(id);
      for (const p of parts.get(id)??[]) for (const k of p.keys) groceries.add(k);
    }
    return Object.fromEntries(labels.map((meal,i)=>[meal,chosen[i]]));
  });
}
