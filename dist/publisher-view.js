import { batchLabel } from "./publisher-food.js";
import { reading } from "./cantonese.js";
import { isCreatorVideo, publishers } from "./recipe-directory.js";

const escape = s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const methodFiles = new Map();
const personalCopies = new Map();

export function methodFile(id) {
  const number = [...id].reduce((sum,c)=>sum+c.charCodeAt(0),0) % 32;
  return "cook/"+number+".json";
}

async function localMethod(r) {
  const file = methodFile(r.id);
  if (!methodFiles.has(file)) {
    const load = fetch(file).then(response=>response.json()).catch(()=>{methodFiles.delete(file);});
    methodFiles.set(file,load);
  }
  const notes = await methodFiles.get(file);
  return notes?.[r.id];
}

// The bundled kitchen notes work without a network. A full publisher card can
// also be read on demand and saved locally, keyed to the same edition.
async function fetchEdition(r) {
  const source = r.sources[0];
  const key = new URL("saved-cards/"+r.id,document.baseURI).href;
  const cache = await globalThis.caches?.open("mise-personal-cards-v1").catch(()=>null);
  const stored = await cache?.match(key).catch(()=>null);
  if (stored) {
    const card = await stored.json().catch(()=>null);
    if (card?.source===source.url && card?.id===r.id) return card.method;
  }
  if (!navigator.onLine) return;
  const response=await fetch("/.netlify/functions/recipe-reader?id="+encodeURIComponent(r.id),{
    headers:{"X-Mise-Reader":"1",Accept:"application/json"}, signal:AbortSignal.timeout(18000)
  });
  if (!response.ok) return;
  const card=await response.json();
  if (card.id!==r.id || card.source!==source.url || !card.method?.length) return;
  await cache?.put(key,new Response(JSON.stringify({id:card.id,source:card.source,method:card.method}))).catch(()=>{});
  return card.method;
}

export function saveDirections(r) {
  // Bundled-only editions need neither a network request nor a retry timer.
  const source = r.sources[0];
  if (isCreatorVideo(source) || source.site==="maangchi" || source.site==="joc" ||
      r.id==="woks-pupu-platter" || r.id==="woks-duo-jiao-chinese-salted-pickled-chilies") return Promise.resolve();
  if (!personalCopies.has(r)) {
    const copy=fetchEdition(r).catch(()=>null);
    personalCopies.set(r,copy);
    copy.then(value=>{
      if (!value) setTimeout(()=>personalCopies.delete(r),60000);
    });
  }
  return personalCopies.get(r);
}

export function groceryBasis(r) {
  const choice = r.sources[0].shopping;
  if (choice) return "Groceries use "+choice+(r.batchOnly ? ", one batch per cooking slot." : ", scaled to your planned servings.");
  if (r.id==="dooby-7-korean-egg-dishes") return "This collection adds the ingredients for all seven preparations.";
  if (r.batchOnly) return "Groceries include one batch per cooking slot" + (r.yieldText ? " ("+r.yieldText+")" : "") + ".";
  if (/\d\s*(to|or|[–-])\s*\d/i.test(r.yieldText)) return "Groceries use "+r.servings+" servings per batch, the lower end of the range.";
  return "Groceries scale to the servings on your calendar.";
}

export function publisherIngredients(r, portions, {counter,measure,limit}) {
  let index=0;
  const scale=r.batchOnly ? 1 : portions/r.servings;
  const lines=r.groups.map(([section,rows])=>{
    const heading=section ? "<h4>"+escape(section)+"</h4>" : "";
    const list=rows.map(raw=>{
      const [n,unit,label,max,optional]=r.items[index++];
      const qty=amount=>amount*scale<.01 ? "under 0.01 "+unit : measure(amount*scale,unit);
      const changed=scale!==1 && n!=null;
      const amount=changed ? '<strong>'+escape(qty(n)+(max ? " to "+qty(max) : ""))+'</strong>' : "";
      const display=changed ? label+(optional ? " (optional)" : "") : raw;
      return '<li><span>'+escape(display)+'</span>'+amount+
        (changed ? '<small>Original · '+escape(raw)+'</small>' : "")+reading(label)+'</li>';
    }).join("");
    return heading+'<ul class="measure-list published-ingredients">'+list+'</ul>';
  }).join("");
  return '<div class="recipe-ingredients"><h3>Ingredients</h3>'+
    (r.batchOnly ? "" : '<div class="count-control"><span>Servings</span>'+counter("recipe",portions,limit,"servings")+'</div>')+
    '</div><p class="reference">'+escape(groceryBasis(r))+
    (scale!==1 ? ' The method uses the original amounts.' : '')+'</p>'+lines;
}

export function cookingCard(r,portions,tools) {
  const src=r.sources[0];
  return '<div id="recipe-cooking"><div class="cook-credit"><a target="_blank" rel="noopener noreferrer" href="'+src.url+'">'+
    publishers[src.site]+' ↗</a><span>'+escape(batchLabel(r))+'</span>'+
    (src.minutes ? '<span>'+tools.duration(src.minutes)+'</span>' : '')+
    '<button class="text-link cooking-jump" data-to-method type="button">Jump to method ↓</button></div>'+(r.id==="woks-duo-jiao-chinese-salted-pickled-chilies" ?
      '<p class="reference">This guide uses the ingredients and method from <a href="#recipe/woks-how-to-make-hunan-salted-chilies-duo-jiao">Homemade Hunan Salted Chilies</a>.</p>' : '')+
    '<div class="recipe-columns published-columns"><section data-recipe-ingredients>'+publisherIngredients(r,portions,tools)+
    '</section><section data-publisher-method><h3>Method</h3><p class="reference" role="status">Loading directions…</p></section></div></div>';
}

export function showDirections(dialog,r) {
  const root=dialog.querySelector("[data-publisher-method]");
  const ingredients=dialog.querySelector("[data-recipe-ingredients]");
  const jump=section=>{
    section.tabIndex=-1;
    section.focus({preventScroll:true});
    section.scrollIntoView({block:"start"});
  };
  dialog.querySelector("[data-to-method]").onclick=()=>jump(root);
  let original,notes,selected="full";
  const render=()=>{
    if (!root.isConnected) return;
    const full=original && (selected==="full" || !notes);
    const content=full ? original : notes;
    if (!content) return;
    root.innerHTML='<div class="method-heading"><h3>Method</h3><button type="button" class="text-link cooking-jump" data-to-ingredients>Ingredients ↑</button></div><div class="method-toolbar"><small>'+
      (full ? publishers[r.sources[0].site] : "Mise cooking notes")+'</small>'+
      (original && notes ? '<button class="text-link" type="button" data-method-toggle>'+(full ? 'Show concise steps' : 'Full directions')+'</button>' : '')+
      '</div>'+content.map(([heading,steps])=>
        (heading ? '<h4>'+escape(heading)+'</h4>' : '')+
        '<ol class="steps">'+steps.map(line=>'<li>'+escape(line)+'</li>').join("")+'</ol>').join("");
    root.querySelector("[data-to-ingredients]").onclick=()=>jump(ingredients);
    root.querySelector("[data-method-toggle]")?.addEventListener("click",()=>{
      selected=full ? "notes" : "full";
      render();
      root.querySelector("[data-method-toggle]")?.focus({preventScroll:true});
    });
  };
  const a=localMethod(r).then(value=>{notes=value;render();});
  const b=saveDirections(r).then(value=>{original=value;render();});
  Promise.all([a,b]).then(()=>{
    if (notes || original || !root.isConnected) return;
    root.innerHTML='<h3>Method</h3><p class="reference">Couldn’t load directions. Reconnect and try again.</p><button class="button light" type="button">Retry</button>';
    root.querySelector("button").onclick=()=>{
      personalCopies.delete(r);
      root.querySelector("button").disabled=true;
      showDirections(dialog,r);
    };
  });
}
