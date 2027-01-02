import { timeFilter, inTime } from "./meal-ideas.js";
import { dishFilters, publishers, searchRecipes } from "./recipe-directory.js";

const sources = [["","All sources"],["mise","Mise kitchen"],...Object.entries(publishers)];
const batch = 24;

export function recipeBrowser(collections,icon) {
  return `<section class="wrap catalog page-body">
    <div class="catalog-title"><h1>Recipe library</h1>
      <div class="pills"><a href="#restaurants/favorites">${icon("heart",15)} Favorites</a>
        <a href="#restaurants/levels">Cooking levels</a><a href="#restaurants/want-to-cook">Want to Cook</a></div>
    </div>
    <div class="catalog-filter">
      <label class="field-search">${icon("search",19)}<input type="search" autocomplete="off" aria-label="Search recipe library" id="library-query" placeholder="Search dishes, ingredients or cooks"></label>
      <select aria-label="Dish type" id="library-type"><option value="">All dish types</option>${dishFilters.map(type=>'<option>'+type+'</option>').join("")}</select>
      ${timeFilter("library-time")}
      <select aria-label="More collections" id="library-collections"><option value="">More collections</option>${collections.slice(4).map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join("")}</select>
    </div>
    <div class="pills catalog-sources" role="group" aria-label="Filter by source">
      ${sources.map(([id,name])=>'<button type="button" data-publisher="'+id+'">'+name+'</button>').join("")}
    </div>
    <p class="reference" data-joc hidden>
      Try <a href="#recipe/joc-chawanmushi">chawanmushi</a> from the
      <a href="https://www.justonecookbook.com/the-ultimate-guide-to-japanese-tableware/" target="_blank" rel="noopener noreferrer">tableware guide ↗</a>
      or browse <a href="#restaurants?source=joc&amp;q=tableware">all 22 Mise picks</a>.
    </p>
    <div class="catalog-status"><span id="library-count" role="status"></span><button class="text-link" id="library-clear" hidden>Clear filters</button></div>
    <div class="library-grid restaurant-grid catalog-results" id="library-results"></div>
    <button class="button light" type="button" id="library-more">Show more recipes</button>
  </section>`;
}

export function mountRecipeBrowser(root,recipes,cards,updateRoute) {
  const params = new URLSearchParams(location.hash.split("?")[1]);
  const input = root.querySelector("#library-query");
  const type = root.querySelector("#library-type");
  const time = root.querySelector("#library-time");
  const filters = root.querySelectorAll("[data-publisher]");
  const results = root.querySelector("#library-results");
  const status = root.querySelector("#library-count");
  const clear = root.querySelector("#library-clear");
  const more = root.querySelector("#library-more");
  let source = sources.find(([id])=>id===params.get("source"))?.[0] ?? "";
  input.value = params.get("q") ?? "";
  if (dishFilters.includes(params.get("type"))) type.value = params.get("type");
  if (["15","30","60"].includes(params.get("time"))) time.value = params.get("time");
  let matches;
  let shown;
  function next() {
    results.insertAdjacentHTML("beforeend",cards(matches.slice(shown,shown+batch),source));
    shown = Math.min(shown+batch,matches.length);
    status.textContent = matches.length.toLocaleString() + (matches.length === 1 ? " dish" : " dishes") +
      (shown < matches.length ? " · Showing " + shown : "");
    more.hidden = shown >= matches.length;
  }
  function filter(writeURL = true) {
    for (const b of filters) b.setAttribute("aria-pressed", String(b.dataset.publisher===source));
    root.querySelector("[data-joc]").hidden = source !== "joc";
    const nextParams = new URLSearchParams();
    if (source) nextParams.set("source",source);
    if (input.value.trim()) nextParams.set("q",input.value.trim());
    if (type.value) nextParams.set("type",type.value);
    if (time.value) nextParams.set("time",time.value);
    clear.hidden = !nextParams.toString();
    if (writeURL) updateRoute("restaurants" + (clear.hidden ? "" : "?" + nextParams));
    matches = searchRecipes(recipes,input.value,source,type.value).filter(r=>inTime(r,time.value));
    shown = 0;
    results.innerHTML = matches.length ? "" : '<p class="favorites-empty">No dishes match. Try another name or clear the filters.</p>';
    next();
  }
  input.addEventListener("input",()=>filter());
  time.addEventListener("change",()=>filter());
  type.addEventListener("change",()=>filter());
  root.querySelector("#library-collections").addEventListener("change",event=>{
    if (event.target.value) location.hash = "restaurants/"+event.target.value;
  });
  for (const b of filters) b.addEventListener("click",()=>{ source = b.dataset.publisher; filter(); });
  clear.addEventListener("click",()=>{
    source = input.value = type.value = time.value = "";
    filter();
    input.focus();
  });
  more.addEventListener("click",()=>{
    const old = shown;
    next();
    results.children[old]?.querySelector("a")?.focus({preventScroll:true});
  });
  filter(false);
}
