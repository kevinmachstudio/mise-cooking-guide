import { showToday } from "./today.js";
import { dateKey } from "./local-date.js";
import { mountCooking, ratingSection } from "./cook-mode.js";
import { buildHaul, haulPage, mountHaul } from "./haul.js";
import { pronounce, stopReading } from "./pronunciation.js";
import { reading, ingredientTerms } from "./cantonese.js";
import { pantry, sauces, recipes, ingredients, days, macros } from "./food.js";
import { meats } from "./cuts.js";
import { restaurants } from "./restaurants.js";
import { chineseRegions } from "./chinese-recipes.js";
import { plannerPage, mountPlanner, storedMeal } from "./planner.js";
import { normalizeText, matchesText } from "./ingredient-match.js";
import { estimatedNutrition, estimatedVersionNutrition } from "./meal-templates.js";
import { fish, fishGroups } from "./fish.js";
import { nutritionPage, nutritionSections } from "./nutrition-guide.js";
import { favoriteRecipesKey, triedRecipesKey, mountKitchenData, recipeNoteKey } from "./kitchen-data.js";
import { recipeVersion, recipeVersions } from "./recipe-versions.js";
import { groceryGuide, groceryGuidePage, mountGroceryGuide } from "./grocery-guide.js";
import { cookingCard, publisherIngredients, showDirections } from "./publisher-view.js";
import { recipeBrowser, mountRecipeBrowser } from "./recipe-browser.js";
import { prepareRecipeSearch, recipeSearchData, matchRecipe, sourceNames, sourceLinks, directoryPhoto, publishers, isCreatorVideo } from "./recipe-directory.js";
import { homeCollection, localRecipes, allRecipes, recipeIngredients } from "./recipe-catalog.js";
import { blackSesameVideos } from "./black-sesame-recipes.js";
import { savedRecipeVideos, savedRecipeReferences } from "./saved-recipe-additions.js";
import { regionalChickenRice } from "./regional-chicken-rice.js";
import { mealGroups, mealSources, mealVideos } from "./meal-picks.js";
import { culinaryClips } from "./culinary-clips.js";

const dailyIndex = new Map(allRecipes.map(r=>[r.id,r]));
const shapes = {
  edit:'<path d="m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/>',
  spark:'<path d="M9 4q0 8 7 8-7 0-7 8 0-8-7-8 7 0 7-8ZM18 2v6m-3-3h6m-2 10v6m-3-3h6"/>',
  refresh:'<path d="M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6m-5 4a8 8 0 0 0 14 3l3-3m0 6v-6h-6"/>',
  play:'<path d="M6 4v16l13-8z" fill="currentColor"/>',
  mark:'<path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-up':'<path d="M6 18 18 6M8 6h10v10"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  jar:'<path d="M7 3h10v4H7zM8 7v2l-3 3v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7l-3-3V7M5 14h14M9 17h6"/>',
  whisk:'<path d="M13 11c-2-1-5 0-7 2s-3 5-2 6 4 0 6-2 3-5 3-7zM4 19c1-3 4-6 9-8m0 0 7-7m-5 9 6-6M3 21l2-2"/>',
  bowl:'<path d="M3 12h18c0 5-3 8-9 8s-9-3-9-8zM9 20h6M6 9c-1-2 2-3 1-5m5 5c-1-2 2-3 1-5m5 5c-1-2 2-3 1-5"/>',
  knife:'<path d="M3 19 19 3c2 4 0 8-3 10l-4 3-2-2-5 7H3zM10 14l2 2"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  people:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/>',
  basket:'<path d="M3 9h18l-3 11H6L3 9zM8 9l4-6 4 6M9 12v5m6-5v5"/>',
  flame:'<path d="M12 22c4 0 7-3 7-7 0-3-2-6-4-8 0 4-2 4-2 4 0-5-2-8-4-9 0 5-4 8-4 13 0 4 3 7 7 7z"/><path d="M12 22c-2 0-3-2-3-4 0-2 2-3 3-5 0 2 3 3 3 5 0 2-1 4-3 4z"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  note:'<path d="M13 20H5V4h14v10l-6 6Zm0 0v-6h6M8 8h8M8 11h5"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  grip:'<path stroke-linecap="round" stroke-width="2.5" d="M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01"/>',
  heart:'<path d="M20.6 5.6a4.6 4.6 0 0 0-6.5 0L12 7.7 9.9 5.6a4.6 4.6 0 0 0-6.5 6.5L12 20.7l8.6-8.6a4.6 4.6 0 0 0 0-6.5Z"/>',
  printer:'<path d="M7 7V3h10v4m0 10h4V8H3v9h4m0-4h10v8H7zm11-2h.01"/>',
  'chevron-left':'<path d="m15 5-7 7 7 7"/>',
  'chevron-right':'<path d="m9 5 7 7-7 7"/>'
};
const icon = (name, size = 20) => '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes[name] + '</svg>';
document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon, el.dataset.icon === "mark" ? 19 : 18); });

const view = document.querySelector("#view");
const hero = document.querySelector(".hero");
const searchDialog = document.querySelector("#search-dialog");
const searchInput = document.querySelector("#search-input");
const searchStatus = document.querySelector("#search-status");
const searchResults = document.querySelector("#search-results");
const recipeDialog = document.querySelector("#recipe-dialog");
const cookDialog = document.querySelector("#cook-dialog");
const moreNav = document.querySelector("#more-nav");
document.addEventListener("click",e=>{
  if (!e.target.closest("#more-nav summary")) moreNav.open=false;
});
document.addEventListener("focusin",e=>{if (!moreNav.contains(e.target)) moreNav.open=false;});
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem("mise-" + key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem("mise-" + key, JSON.stringify(value)); return true; } catch { return false; }
};
const byId = (items, id) => items.find(item => item.id === id);
const favoriteIds = () => new Set(read(favoriteRecipesKey, []));
const starterKey = "favorites-dec14-v1";
if (!read(starterKey, false)) {
  const merged = favoriteIds();
  for (const id of ["sashimi-nigiri","classic-beef-pho","tempura-udon","shakshuka-hummus","sundubu-jjigae"]) merged.add(id);
  if (write(favoriteRecipesKey, [...merged])) write(starterKey, true);
}
const triedIds = () => new Set(read(triedRecipesKey, []));
const recipeContext = recipe => restaurants[recipe.restaurant]?.name ?? recipe.origin ?? (recipe.template ? "Weekly templates" : "Lunch plan");
prepareRecipeSearch(allRecipes, recipeIngredients, r=>[
  recipeContext(r),restaurants[r.restaurant]?.place,r.region && "regional Chinese",chineseRegions[r.region],
  r.time && duration(r.time), r.template && Math.round(r.nutrition[0]) + " g protein",
  Number.isInteger(r.day) && macros(r)[0] + " g protein"
].filter(Boolean).join(" "));
const pantryIndex = pantry.flatMap(p => p.staples.map(([name,desc,swap],index) => ({
  name, desc, swap, cuisine:p.name, region:p.region, link:"#pantry/" + p.id + "/" + index
})));
const asCount = (value, max = 12) => Math.max(1, Math.min(max, Math.floor(Number(value) || 1)));
const notice = text => {
  const toast = document.querySelector("#toast");
  toast.textContent = text;
  toast.classList.add("shown");
  clearTimeout(notice.timeout);
  notice.timeout = setTimeout(() => toast.classList.remove("shown"), 2400);
};
async function copyText(field, status, success = "Copied to clipboard.") {
  try {
    await navigator.clipboard.writeText(field.value);
    if (field.isConnected && field.closest("dialog")?.open) status.textContent = success;
  } catch {
    if (!field.isConnected || !field.closest("dialog")?.open) return;
    field.hidden = false;
    field.focus();
    field.select();
    status.textContent = "Text selected. Use your device’s Copy command.";
  }
}
let selected = Object.assign({}, read("week", {}));
let portions = asCount(read("portions", 1), 8);
let saucePortions = asCount(read("sauce-portions", 2));
let weekTab = "week";
let cuisine = "japanese";
let currentRoute = "";
let returnRoute = "lunches";
let recipeToOpen;
let pantryRegion = "All";
let sauceFilter = "All";
let sauceCuisine = "All";
let sauceQuery = "";
let recipePortions = 1;
let recipePortionLimit = 8;
let displayedRecipe;
let displayedVersion = "original";
let plannedPortion;
let plannedServings;
let planner;

const recipeRoute = recipe => "#recipe/" + recipe.id;
// A publisher may decline off-site thumbnails. Keep the link and calendar usable.
document.addEventListener("error", event=>{
  const image = event.target;
  if (!image.matches?.("img[data-source-photo]")) return;
  image.removeAttribute("data-source-photo");
  image.src = "assets/recipe-link.svg";
},true);
const dishPhoto = (recipe, lazy = true, alt = recipe.name) => recipe.web ? directoryPhoto(recipe,lazy,alt) : '<img src="assets/' + (recipe.image ?? recipe.id) + '.' + (recipe.imageExt ?? "webp") + '" alt="' + alt + '"' + (lazy ? ' loading="lazy"' : '') + '>';
const dayOptions = index => recipes.filter(recipe => recipe.day === index);
const weekRecipes = () => days.map((_, index) => dayOptions(index).find(recipe => recipe.id === selected[index]) ?? dayOptions(index)[0]);
const typeLinks = [
  ["restaurants","bowl","Recipe library","Browse by dish, ingredient or creator, including W2 Kitchen and Chef Lee.","fern"],
  ["pantry","jar","Pantry staples","The ingredients that build a cuisine.","sage"],
  ["sauces","whisk","Sauce calculator","Easy sauces, scaled to your table.","peach"],
  ["lunches","bowl","5-day lunch plan","Ten high-protein recipes to mix and match.","gold"],
  ["meat","knife","Meat & cuts","Know what to buy and how to cook it.","rose"]
];
const chip = (label, img = null) => '<span class="chip">' + (img ? icon(img,15) : "") + label + '</span>';
const sectionIntro = (label, title, description, img) => '<section class="page-head"><div class="wrap"><a href="#home" class="crumb">Home</a><span class="crumb-divider">/</span><span class="crumb-current">' + label + '</span><div class="page-heading"><div><h1>' + title + '</h1><p>' + description + '</p></div><div class="page-icon">' + icon(img,55) + '</div></div></div></section>';

function home() {
  return '<section class="wrap explore"><div class="section-head"><div><div class="eyebrow"><i></i> THE CHEAT SHEETS</div><h2>What are we cooking?</h2></div><p>Pick a guide and get straight to the good part.</p></div><div class="tiles">' +
    typeLinks.map(([id,img,title,desc,color]) => '<a class="tile ' + color + '" href="#' + id + '"><div class="tile-top"><span class="tile-icon">' + icon(img,26) + '</span>' + (id === "restaurants" ? '' : '<span class="tile-arrow">' + icon("arrow-up",19) + '</span>') + '</div><h3>' + title + '</h3><p>' + desc + '</p></a>').join("") +
    '</div></section><section class="wrap home-plan"><div class="feature-images">' + [recipes[2], recipes[4], recipes[8]].map(r => '<a href="' + recipeRoute(r) + '">' + dishPhoto(r) + '</a>').join("") +
    '</div><div class="feature-copy"><div class="eyebrow"><i></i> THE LUNCH PLAN</div><h2>5 Days of High-Protein Asian Lunches</h2><p>Choose one of two lunches for each day, then get a grocery list and a prep schedule for the week.</p><a class="button dark" href="#lunches">Build your lunch plan ' + icon("arrow") + '</a></div></section>';
}

function pantryPage() {
  const item = byId(pantry, cuisine) ?? pantry[0];
  const regions = ["All", ...new Set(pantry.map(p => p.region))];
  const visible = pantry.filter(p => pantryRegion === "All" || p.region === pantryRegion);
  const related = localRecipes.filter(r => r.cuisine.toLowerCase().startsWith(item.name.toLowerCase()));
  return sectionIntro("Pantry", "Pantry staples", "Browse " + pantryIndex.length + " ingredient entries across " + pantry.length + " cuisines, with uses and substitutions.", "jar") +
    '<section class="wrap page-body"><div class="guide-navigation pills"><a href="#today/tonight">My ingredients</a><a href="#pantry" aria-current="page">Pantry staples</a><a href="#pantry/groceries">Grocery guide</a></div><div class="pantry-search"><label class="field-search">' + icon("search",19) + '<input id="pantry-search" type="search" autocomplete="off" placeholder="Try 冬菇, dung1 gu1, or xiāng gū" aria-label="Search pantry ingredients across all cuisines"></label><button class="button light" type="button" data-clear-pantry hidden>Clear</button></div><div id="pantry-matches" hidden><p id="pantry-search-count" aria-live="polite"></p><div id="pantry-results" class="pantry-result-grid"></div></div><div id="pantry-browse"><div class="pills" aria-label="Filter by region">' + regions.map(region => '<button data-region="' + region + '" aria-pressed="' + (pantryRegion === region) + '">' + region + '</button>').join("") + '</div><div class="pantry-layout"><aside class="cuisine-list" aria-label="Choose a cuisine">' +
    visible.map(p => '<a href="#pantry/' + p.id + '" class="cuisine-choice" ' + (p.id === item.id ? 'aria-current="true"' : '') + '><span class="emblem" aria-hidden="true">' + p.emblem + '</span><span>' + p.name + '</span>' + icon("arrow",16) + '</a>').join("") +
    '</aside><article class="pantry-content"><header class="detail-banner ' + item.color + '"><span class="emblem" aria-hidden="true">' + item.emblem + '</span><div><h2>' + item.name + ' pantry</h2><p>' + item.summary + '</p></div></header><div class="staples">' +
    item.staples.map(([name,desc,swap],i) => '<div class="staple" id="ingredient-' + i + '"><h3>' + name + '</h3>' + reading(name) + '<p>' + desc + '</p><p class="swap"><strong>Swap</strong> ' + swap + '</p></div>').join("") +
    '</div><div class="related"><h3>Put it to work</h3><div>' + item.sauces.map(id => '<a class="text-link" href="#sauces/' + id + '">' + byId(sauces,id).name + icon("arrow-up",15) + '</a>').join("") +
    related.map(r => '<a class="text-link" href="' + recipeRoute(r) + '">' + r.name + icon("arrow-up",15) + '</a>').join("") + '</div></div></article></div></div></section>';
}

function updatePantrySearch(input) {
  const query = normalizeText(input.value);
  const matches = view.querySelector("#pantry-matches");
  matches.hidden = !query;
  view.querySelector("#pantry-browse").hidden = !!query;
  view.querySelector("[data-clear-pantry]").hidden = !input.value;
  if (!query) return;
  const results = pantryIndex.map(item => {
    const title = normalizeText(item.name);
    const weight = title === query ? 4 : title.startsWith(query) ? 3 : matchesText(query,item.name) ? 2 : 1;
    return {item,weight};
  }).filter(({item}) => matchesText(query,[ingredientTerms(item.name),item.desc,item.swap,item.cuisine,item.region].join(" ")))
    .sort((a,b) => b.weight - a.weight);
  view.querySelector("#pantry-search-count").textContent = results.length + (results.length === 1 ? " ingredient entry" : " ingredient entries") + " across all cuisines";
  view.querySelector("#pantry-results").innerHTML = results.length ? results.map(({item}) => '<article class="pantry-result staple"><a href="' + item.link + '"><span class="mini">' + item.cuisine + '</span><h3>' + item.name + '</h3></a>' + reading(item.name) + '<p>' + item.desc + '</p><p class="swap"><strong>Swap</strong> ' + item.swap + '</p></article>').join("") : '<p class="empty">No ingredients match. Try a shorter name or a cuisine such as Korean.</p>';
}

const fractions = new Map([[0.125,"⅛"],[0.25,"¼"],[0.375,"⅜"],[0.5,"½"],[0.625,"⅝"],[0.75,"¾"],[0.875,"⅞"]]);
function numberLabel(n) {
  const whole = Math.floor(n);
  const fraction = fractions.get(n - whole);
  return fraction ? (whole || "") + fraction : n.toLocaleString("en-US", {maximumFractionDigits:2});
}
function measure(amount, unit) {
  if (!unit) return numberLabel(amount);
  if (unit === "kg" && amount < 1) return measure(amount * 1000,"g");
  if (unit === "L" && amount < 1) return measure(amount * 1000,"mL");
  if (unit === "tbsp" && amount < 1) return measure(amount * 3,"tsp");
  if (unit === "cup" || unit === "cups") {
    if (amount < .25) return measure(amount * 48,"tsp");
    unit = amount > 1 ? "cups" : "cup";
  }
  if (unit === "tsp" && amount >= 3) {
    const tbsp = Math.floor(amount / 3);
    const remain = amount % 3;
    return numberLabel(tbsp) + " tbsp" + (remain ? " + " + numberLabel(remain) + " tsp" : "");
  }
  if (unit === "cloves" || unit === "stalks") unit = unit.slice(0,-1);
  if (amount>1 && ["bunch","inch","dash","pinch"].includes(unit)) return numberLabel(amount) + " " + unit + "es";
  if (amount>1 && unit==="leaf") return numberLabel(amount)+" leaves";
  const plural = ["egg","clove","chile","stalk","sprig","slice","head","stick","sheet","piece","pack","can","block","pod","handful","bag","strip","pint","quart","rice cup"].includes(unit) && amount > 1;
  return numberLabel(amount) + " " + unit + (plural ? "s" : "");
}

function counter(key, value, max, label) {
  return '<div class="counter"><button type="button" data-adjust="' + key + '" data-step="-1" aria-label="Fewer ' + label + '" ' + (value <= 1 ? 'disabled' : '') + '>' + icon("minus",17) +
    '</button><output aria-live="polite">' + numberLabel(value) + '</output><button type="button" data-adjust="' + key + '" data-step="1" aria-label="More ' + label + '" ' + (value === max ? 'disabled' : '') + '>' + icon("plus",17) + '</button></div>';
}

const sauceUses = {Marinade:"Marinades",Dipping:"Dipping sauces","Stir-fry":"Stir-fry sauces",Glaze:"Glazes",Dressing:"Dressings",Salsa:"Salsas",Finishing:"Finishing sauces"};
function sauceCards(focus) {
  const visible = sauces.filter(s => (sauceFilter === "All" || s.use === sauceFilter) &&
    (sauceCuisine === "All" || (sauceCuisine === "Other" ? !/^(Chinese|Japanese|Taco-style)/.test(s.cuisine) : s.cuisine.startsWith(sauceCuisine))) &&
    matchesText(sauceQuery,[s.name,s.cuisine,sauceUses[s.use],s.desc,...s.items.map(([name]) => ingredientTerms(name))].join(" ")));
  const card = s =>
    '<article class="sauce-card ' + (focus === s.id ? "target" : "") + '" id="sauce-' + s.id + '"><div class="sauce-head ' + s.color + '"><span class="sauce-icon">' + icon("whisk",25) + '</span><div><div class="mini">' + s.cuisine + ' <b>·</b> ' + s.time + ' min</div><h2>' + s.name + '</h2></div></div><div class="sauce-body"><p>' + s.desc + '</p><div class="ratio"><strong>Ratio</strong> ' + s.ratio + '</div><ul class="measure-list">' +
    s.items.map(([ingredient,base]) => '<li><span>' + ingredient + '</span><strong>' + measure(base * saucePortions / 2, "tsp") + '</strong>' + reading(ingredient) + '</li>').join("") +
    '</ul><p class="method">' + s.method + '</p><p class="swap"><strong>Swap</strong> ' + s.swap + '</p>' + (s.recipe ? '<a class="text-link" href="#recipe/' + s.recipe + '">Try it on ' + byId(allRecipes,s.recipe).name + '</a>' : '') + '</div></article>';
  return '<p class="sauce-count" aria-live="polite">' + visible.length + (visible.length === 1 ? ' sauce' : ' sauces') + '</p>' +
    (visible.length ? Object.entries(sauceUses).map(([key,label]) => {
      const group = visible.filter(s => s.use === key);
      return group.length ? '<section class="sauce-section"><h2>' + label + '</h2>' +
        (key === "Marinade" ? '<p>Marinate in the fridge. Reserve a clean portion for dipping or brushing before adding raw meat or fish. <a href="https://ask.fsis.usda.gov/article/Can-you-reuse-meat-marinade">USDA marinade guidance</a></p>' : '') +
        '<div class="sauce-grid">' + group.map(card).join("") + '</div></section>' : '';
    }).join("") : '<p class="empty">No sauces match. Try another style, category, or ingredient.</p>');
}

function saucePage(focus) {
  const typeFilters = [["All","All uses"],...Object.entries(sauceUses)];
  return sectionIntro("Sauces", "Sauce calculator", "Choose a style and use, then scale measurements for your table.", "whisk") +
    '<section class="wrap page-body"><div class="sauce-controls"><div class="control-bar"><label class="field-search sauce-search">' + icon("search",18) + '<input id="sauce-search" type="search" autocomplete="off" aria-label="Search sauces" placeholder="Try garlic, ponzu, or tomatillo"></label><div class="count-control">' + icon("people") + '<span>People</span>' + counter("sauce",saucePortions,12,"people") + '</div></div><div class="pills" aria-label="Filter sauce cuisine">' + ["All","Chinese","Japanese","Taco-style","Other"].map(name => '<button data-sauce-cuisine="' + name + '" aria-pressed="' + (name === sauceCuisine) + '">' + (name === "All" ? "All styles" : name) + '</button>').join("") + '</div><div class="pills" aria-label="Filter sauce use">' + typeFilters.map(([key,label]) => '<button data-sauce-filter="' + key + '" aria-pressed="' + (key === sauceFilter) + '">' + label + '</button>').join("") + '</div></div><div id="sauce-results">' + sauceCards(focus) + '</div></section>';
}

function weekCards() {
  const week = weekRecipes();
  return '<div class="week-grid">' + week.map((r, index) => '<article class="day-card"><div class="day-title"><h2>' + days[index] + '</h2>' + chip(r.cuisine) + '</div><a class="day-visual" href="' + recipeRoute(r) + '">' + dishPhoto(r) + '</a><div class="day-content"><h3><a href="' + recipeRoute(r) + '">' + r.name + '</a></h3><p>' + r.desc +
    '</p><div class="day-meta">' + chip(macros(r)[0] + ' g protein',"flame") + chip(r.time + " min","clock") + '</div><label class="option-label" for="day-' + index + '">Choose your lunch</label><select id="day-' + index + '" data-day="' + index + '">' +
    dayOptions(index).map(option => '<option value="' + option.id + '" ' + (option === r ? 'selected' : '') + '>' + option.name + '</option>').join("") + '</select><a class="text-link" href="' + recipeRoute(r) + '">Open recipe ' + icon("arrow",16) + '</a></div></article>').join("") + '</div>';
}
function recipeLibrary() {
  return '<div class="library-grid">' + recipes.map(r => '<a class="library-card" href="' + recipeRoute(r) + '">' + dishPhoto(r) + '<div><div class="mini">' + r.cuisine + '</div><h2>' + r.name + '</h2><p>' + macros(r)[0] + ' g protein · ' + r.time + ' min</p></div></a>').join("") + '</div>';
}

function duration(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && hours + " hr", rest && rest + " min"].filter(Boolean).join(" ");
}

function favoriteButton(recipe, saved, inCard = false) {
  return '<button class="' + (inCard ? 'icon-button card-favorite' : 'button light') + ' recipe-favorite" type="button" data-favorite-recipe="' + recipe.id +
    '" aria-pressed="' + saved + '" aria-label="Favorite ' + recipe.name + '"' + (inCard ? ' title="Favorite recipe"' : '') + '>' +
    icon("heart",18) + (inCard ? '' : ' Favorite') + '</button>';
}

const savedRecipes = ids => [...ids].reverse().map(id => byId(allRecipes,id)).filter(Boolean);
const recipeCount = count => count + (count === 1 ? " recipe" : " recipes");

const planButton = (r, label = "Plan") => '<button class="button dark plan-dish" type="button" data-plan-dish="' + r.id +
  '" aria-label="Plan ' + r.name + '">' + icon("plus",16) + ' ' + label + '</button>';

function restaurantCards(items, favorites, compact = false, source = "") {
  return items.map(r => {
    const place = restaurants[r.restaurant];
    const location = place?.place ?? chineseRegions[r.region];
    if (r.web || compact) {
      const selected = r.sources?.find(s=>s.site===source);
      const names = sourceNames(r);
      const primary = selected ? publishers[source] : r.web ? names[0] : "Mise";
      const count = names.length + (r.web ? 0 : 1) - 1;
      const footer = '<a href="' + recipeRoute(r) + '" aria-label="View recipe for ' + r.name + '">View recipe</a>';
      const detail = r.web ? (selected?.alias ?? r.desc) : r.cuisine;
      return '<article class="restaurant-recipe dish-card"><a class="library-card restaurant-card" href="' + recipeRoute(r) + '">' +
        dishPhoto(r,true,"") + '<div><div class="restaurant-origin">' + primary + (count > 0 ? ' <span>+ ' + count + '</span>' : '') +
        (r.time ? ' <small>· ' + duration(r.time) + '</small>' : '') +
        '</div><h2>' + r.name + '</h2>' + (detail ? '<p>' + detail + '</p>' : '') +
        '</div></a>' + favoriteButton(r,favorites.has(r.id),true) +
        '<div class="dish-footer">' + footer + planButton(r) + '</div></article>';
    }
    return '<article class="restaurant-recipe"><a class="library-card restaurant-card" href="' + recipeRoute(r) + '">' + dishPhoto(r,true,"") + '<div><div class="restaurant-origin">' +
      recipeContext(r) + (location && location !== r.origin ? ' <span>· ' + location + '</span>' : '') + '</div><h2>' + r.name + '</h2><p>' + r.desc +
      '</p><div class="restaurant-meta">' + chip(duration(r.time),"clock") + chip(r.cuisine) + '</div></div></a>' + favoriteButton(r,favorites.has(r.id),true) + '</article>';
  }).join("");
}

function favoriteCards(items, favorites) {
  return items.length ? restaurantCards(items,favorites) : '<div class="favorites-empty"><h2>No favorites yet</h2><p>Tap the heart on a recipe card to save it here.</p><a class="button dark" href="#restaurants">Browse recipes</a></div>';
}

function refreshFavorites() {
  const favorites = favoriteIds();
  const results = view.querySelector("[data-favorite-results]");
  if (results) {
    const focused = [...results.querySelectorAll("[data-favorite-recipe]")].indexOf(document.activeElement);
    const saved = savedRecipes(favorites);
    results.innerHTML = favoriteCards(saved,favorites);
    view.querySelector("[data-favorite-count]").textContent = recipeCount(saved.length);
    if (focused >= 0) {
      const buttons = results.querySelectorAll("[data-favorite-recipe]");
      (buttons[Math.min(focused,buttons.length-1)] ?? view.querySelector('[href="#restaurants/favorites"]')).focus({preventScroll:true});
    }
  }
  for (const button of document.querySelectorAll("[data-favorite-recipe]")) {
    button.setAttribute("aria-pressed",String(favorites.has(button.dataset.favoriteRecipe)));
  }
  planner?.favorites();
}

function refreshTried() {
  const tried = triedIds();
  for (const button of document.querySelectorAll("[data-tried-recipe]")) {
    button.setAttribute("aria-pressed",String(tried.has(button.dataset.triedRecipe)));
  }
  planner?.recommendations();
}

const cookingPaths = [
  ["Chinese", [
    ["Steamed egg", "#recipe/steamed-eggs-with-garlic-chives", "Set a smooth egg custard with gentle steam."],
    ["Shrimp and egg", "#recipe/woks-stir-fried-shrimp-eggs", "Time the shrimp and soft scrambled eggs in one pan."],
    ["Mapo tofu", "#recipe/sichuan-mapo-tofu", "Build a spicy sauce and handle soft tofu gently."],
    ["Lion’s head meatballs", "#recipe/lions-head-meatballs", "Shape tender meatballs and braise them."],
    ["Cantonese steamed fish", "#recipe/cantonese-ginger-scallion-fish", "Judge when the fish is done and finish with hot oil."],
    ["Sweet and sour chicken", "#recipe/woks-sweet-and-sour-chicken", "Fry the chicken and toss it in sauce just before serving."]
  ]],
  ["Japanese", [
    ["Teriyaki chicken", "#recipe/teriyaki-chicken", "Reduce a soy glaze until it coats the chicken."],
    ["Oyakodon", "#recipe/woks-oyakodon", "Simmer chicken and set the egg gently in broth.", ["Just One Cookbook","https://www.justonecookbook.com/oyakodon/"]],
    ["Chicken katsu curry", "#recipe/chicken-katsu-curry", "Coordinate crispy breaded chicken, rice, and curry."]
  ]],
  ["Korean", [
    ["Bibimbap", "#recipe/maangchi-bibimbap", "Prepare and season the toppings before assembling the bowl."],
    ["Kimchi jjigae", "#recipe/maangchi-kimchi-jjigae", "Build a stew around the flavor of aged kimchi."],
    ["Galbitang", "#recipe/galbitang", "Skim and simmer short ribs for a clear broth."]
  ]]
];

function cookingLevels() {
  const reviews=read("reviews",{});
  const rated=Object.keys(reviews).filter(id=>dailyIndex.has(id))
    .sort((a,b)=>reviews[b].date.localeCompare(reviews[a].date) || reviews[b].taste-reviews[a].taste);
  const done=url=>reviews[url.slice("#recipe/".length)]?.mastered;
  const paths=cookingPaths.map(([cuisine,steps])=>{
    const next=steps.findIndex(([,url])=>!done(url));
    const count=steps.filter(([,url])=>done(url)).length;
    return `<section><h2>${cuisine} <small>${count} / ${steps.length} mastered</small></h2><ol>
      ${steps.map(([name,url,skill,extra],i)=>{
        const mastered=done(url);
        const locked=!mastered && i>next;
        return `<li class="${locked?"locked":mastered?"mastered":"next"}">
          ${locked ? `<strong>${name}</strong>`:`<a href="${url}">${name}</a>`}
          <small>${mastered?"✓ Mastered":locked?"Unlock after "+steps[i-1][0]:"Up next"}</small>
          <p>${skill}</p>${extra&&!locked?`<a class="text-link" href="${extra[1]}">${extra[0]} ↗</a>`:""}</li>`;
      }).join("")}</ol></section>`;
  }).join("");
  const list=rated.map(id=>{
    const r=dailyIndex.get(id);
    const v=reviews[id];
    const details=[v.taste&&v.taste+"/5 taste",v.difficulty,v.minutes&&v.minutes+" min",v.again&&"Make again · "+v.again,v.mastered&&"Mastered"].filter(Boolean);
    return `<a class="review-row" href="${recipeRoute(r)}">${dishPhoto(r,true,"")}<span><b>${r.name}</b><small>${details.join(" · ")||"Tried"}</small></span>${icon("chevron-right",16)}</a>`;
  }).join("");
  return `<section class="wrap page-body cooking-levels">${paths}</section>
    <section class="wrap review-history"><h2>My ratings</h2>${list||"<p>Rate a dish from its recipe or when you finish cook mode.</p>"}</section>`;
}

function restaurantPage(filter, region) {
  const filters = [["all","All recipes"],["levels","Cooking levels"],["favorites","Favorites"],["want-to-cook","Want to Cook"],["breakfast","Breakfast"],["black-sesame","Black sesame"],["saved-recipes","Saved recipes"],["meal-picks","Meal picks"],["culinary-class-wars","Culinary Class Wars"],["chicken-rice","Chicken & rice"],["italian","Italian"],["fusion","Asian fusion"],["bay","Bay Area"],["dim-sum","Dim sum"],["china","Regional Chinese"],["chains","Chain favorites"],["prep","Meal prep"],["us","Elsewhere in the U.S."],["asia","Across Asia"]];
  const active = filters.some(([id]) => id === filter) ? filter : "all";
  if (active === "all") return recipeBrowser(filters, icon);
  if (active === "levels") {
    return sectionIntro("Recipes","Cooking levels","Mark a dish mastered in My rating to unlock the next step. Every dish is also available in Recipes.", "book") +
      '<div class="wrap pills"><a href="#restaurants">All recipes</a><a href="#restaurants/levels" aria-current="page">Cooking levels</a></div>' + cookingLevels();
  }
  const activeRegion = Object.hasOwn(chineseRegions,region) ? region : "all";
  const favorites = favoriteIds();
  const showingFavorites = active === "favorites";
  const requestedRecipes = new Set(["hainanese-chicken-rice", "taiwanese-tea-eggs"]);
  const regionalRiceIds = new Set(regionalChickenRice.map(recipe => recipe.id));
  const mealPickIds = new Set([...Object.keys(mealSources), ...mealGroups.flatMap(([,ids]) => ids)]);
  const visible = showingFavorites ? savedRecipes(favorites) : allRecipes.filter(r => {
    const place = restaurants[r.restaurant];
    return (active === "meal-picks" && mealPickIds.has(r.id)) || r.collection === active || r.relatedCollection === active || (active === "saved-recipes" && (requestedRecipes.has(r.id) || regionalRiceIds.has(r.id))) || (active === "chicken-rice" && r.id === "hainanese-chicken-rice") || place?.area === active || (active === "dim-sum" && r.dimSum) || (active === "prep" && (r.template || Number.isInteger(r.day))) ||
      (active === "chains" && place?.chain) || (active === "china" && r.region && (activeRegion === "all" || activeRegion === r.region));
  });
  const regionFilters = active === "china" ? '<div class="pills recipe-region-filters" aria-label="Filter Chinese recipes by region">' + [["all","All regions"],...Object.entries(chineseRegions)].map(([id,label]) =>
    '<a href="#restaurants/china' + (id === "all" ? "" : "/" + id) + '"' + (activeRegion === id ? ' aria-current="page"' : '') + '>' + label + '</a>').join("") + '</div>' : "";
  const [title,description] = {
    favorites:["Favorites","Your saved recipes."],
    "want-to-cook":["Want to Cook","Recipes to try next."],
    breakfast:["Breakfast meals","Breakfasts from Japan, Korea, England, Vietnam, and the Philippines, plus black sesame oats."],
    "black-sesame":["Black sesame recipes","Make tang yuan, sesame milk, dessert soup, cookies, or black sesame oats."],
    "saved-recipes":["Saved recipes","Recent recipe additions, cooking videos, and links."],
    "chicken-rice":["Chicken & rice","Compare Malaysian, Singaporean, Thai, and Vietnamese takes on chicken and rice."],
    "culinary-class-wars":["Culinary Class Wars","Cooking highlights from the official Netflix K-Content channel."],
    "meal-picks":["Meal picks","Breakfast, lunch, dinner and tea, with recipes and cooking videos."],
    italian:["Italian recipes","Polenta, pasta, and regional Italian dishes."],
    fusion:["Asian fusion","Home adaptations inspired by dishes from the Bay Area and beyond."]
  }[active] ?? ["Recipe library","Browse restaurant favorites, regional classics, and quick lunches."];
  const orderingGuideLink = active === "chains" ? '<p class="health-links"><a href="#nutrition/protein-orders">High-protein takeout orders</a></p>' : "";
  const videoLinks = active === "black-sesame" ? '<section class="recipe-inspiration sesame-videos" aria-labelledby="sesame-videos-title"><h2 id="sesame-videos-title">Saved videos</h2><ul>' +
    blackSesameVideos.map(([label,url]) => '<li><a href="' + url + '">' + label + '</a></li>').join("") + '</ul></section>' : "";
  const referenceLinks = active === "saved-recipes" ? '<section class="recipe-inspiration sesame-videos" aria-labelledby="saved-reference-title"><h2 id="saved-reference-title">Saved links</h2><ul>' +
    savedRecipeReferences.map(([label,url]) => '<li><a href="' + url.replaceAll("&","&amp;") + '">' + label + '</a></li>').join("") + '</ul></section>' : "";
  const mealMenu = active === "meal-picks" ? '<section class="recipe-inspiration"><h2>Meal ideas</h2><ul>' +
    mealGroups.map(([label,ids]) => '<li><strong>' + label + '</strong> · ' + ids.map(id => {
      if (id === "#restaurants/dim-sum") return '<a href="' + id + '">Dim sum recipes</a>';
      const recipe = byId(allRecipes,id);
      return '<a href="' + recipeRoute(recipe) + '">' + recipe.name + '</a>';
    }).join(' · ') + '</li>').join('') +
    '</ul><p><a href="https://baike.baidu.com/item/八大菜系/873948">Eight Great Cuisines of China · Baidu Baike</a></p></section>' : "";
  return sectionIntro("Recipes",title,description,showingFavorites ? "heart" : "bowl") +
    '<section class="wrap page-body"><div class="restaurant-controls"><div class="pills" aria-label="Filter recipes">' +
    filters.map(([id,label]) => '<a href="#restaurants' + (id === "all" ? "" : "/" + id) + '" ' + (active === id ? 'aria-current="page"' : '') + '>' + label + '</a>').join("") +
    '</div><p' + (showingFavorites ? ' data-favorite-count role="status"' : '') + '>' + (active === 'culinary-class-wars' ? culinaryClips.length + ' clips' : recipeCount(visible.length)) + '</p></div>' + regionFilters + orderingGuideLink + mealMenu +
    (active === "culinary-class-wars" ? '<div class="culinary-clip-grid">' + culinaryClips.map(clip => videoPanel(clip,clip.title)).join("") + '</div>' :
    '<div class="library-grid restaurant-grid"'  + (showingFavorites ? ' data-favorite-results' : '') + '>' +
    (showingFavorites ? favoriteCards(visible,favorites) : restaurantCards(visible,favorites)) + '</div>') + videoLinks + referenceLinks + '</section>';
}
function groceryList() {
  const totals = new Map();
  for (const r of weekRecipes()) {
    for (const [id, quantity] of r.items) totals.set(id, (totals.get(id) ?? 0) + quantity * portions);
  }
  const key = "groceries-" + weekRecipes().map(r => r.id).join("-") + "-" + portions;
  const checked = read(key, []);
  const groups = ["Protein","Produce","Grains & noodles","Frozen & chilled","Pantry"];
  return '<div class="list-intro"><div><h2>Your grocery list</h2><p>For ' + (portions * 5) + ' lunches. Meat and seafood weights are raw. For rice, buy about ' + numberLabel(Math.ceil((totals.get("rice") ?? 0) / 30) * 10) + ' g dry or use the cooked amount below.</p></div><button type="button" class="button light" data-print>' + icon("printer",18) + ' Print list</button></div><div class="grocery-grid" data-grocery-key="' + key + '">' +
    groups.map(group => '<section class="grocery-group"><h3>' + group + '</h3>' + [...totals].filter(([id]) => ingredients[id][2] === group).map(([id,n]) => {
      const [label,unit] = ingredients[id];
      return '<div class="grocery-line"><label class="grocery-item"><input type="checkbox" data-grocery="' + id + '" ' + (checked.includes(id) ? "checked" : "") + '><span>' + label + '</span><strong>' + (["clove","chile","egg"].includes(unit) ? numberLabel(n) : measure(n,unit)) + '</strong></label>' + reading(label) + '</div>';
    }).join("") + '</section>').join("") + '</div>';
}
function prep() {
  const week = weekRecipes();
  const riceAmount = week.reduce((total, r) => total + (r.items.find(([id]) => id === "rice")?.[1] ?? 0) * portions, 0);
  const wednesday = week[2].id === "shrimp-fried-rice" ? "Make the fried rice on Wednesday from chilled cooked rice. Freeze the Wednesday rice on Sunday if you need to hold it longer than three days, then thaw it in the fridge." : "Cook the Thai basil chicken on Sunday or Wednesday. Fry the egg on Wednesday.";
  return '<div class="prep-layout"><article class="prep-checklist"><div class="eyebrow"><i></i> SUNDAY PREP · ABOUT 75 MINUTES</div><h2>Cook ahead for your week</h2><p>Timing assumes one or two portions per day and a stovetop with two burners. For bigger batches, allow extra time for browning and cooling.</p><ol class="timeline">' +
    [["0–15 min","Start rice and prep produce","Cook enough rice to yield " + numberLabel(riceAmount) + " g for the week. Wash and chop the vegetables for Monday to Wednesday and leave later-week greens whole. Label your containers."],
     ["15–30 min","Mix sauces and cook Monday’s protein","Measure the seasonings for the first two lunches. Cook " + week[0].name + " using the recipe. Keep wet toppings away from crunchy vegetables."],
     ["30–55 min","Cook Tuesday’s lunch","Make " + week[1].name + ". " + wednesday + " If you’re cooking Wednesday’s protein now, overlap it with Tuesday’s cooking on a second burner."],
     ["55–75 min","Portion, chill, and freeze","Portion cooked food in shallow containers. Refrigerate Monday through Wednesday’s cooked portions within 2 hours, or 1 hour above 90°F / 32°C. Chill the rice promptly and freeze Thursday and Friday portions."],
     ["Thursday and Friday","Finish later-week lunches","Cook " + week[3].name + " on Thursday and " + week[4].name + " on Friday, or freeze cooked proteins on Sunday and thaw each in the fridge overnight. Keep any raw meat for later in the week frozen until it’s time to thaw it."]].map(([time,title,copy]) =>
    '<li><span>' + time + '</span><div><h3>' + title + '</h3><p>' + copy + '</p></div></li>').join("") +
    '</ol></article><aside class="safety-note sage"><span class="tile-icon">' + icon("clock",25) + '</span><h3>Store & reheat safely</h3><ul><li>Keep the fridge at 40°F / 4°C or colder.</li><li>Eat refrigerated cooked leftovers within 3–4 days. Freeze portions you’ll need beyond that.</li><li>Reheat cooked leftovers to 165°F / 74°C. Stir microwave meals halfway through and check the center.</li><li>Pack raw cucumber, herbs, and slaw separately to keep them crisp and cold.</li></ul><a class="text-link" href="https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts">FoodSafety.gov storage chart ' + icon("arrow-up",15) + '</a></aside></div>';
}
function lunchPage() {
  const week = weekRecipes();
  const avg = Math.round(week.reduce((sum, r) => sum + macros(r)[0], 0) / week.length);
  const tabs = [["week","5-day plan","bowl"],["recipes","All 10 recipes","jar"],["groceries","Grocery list","basket"],["prep","Prep walkthrough","clock"]];
  const panels = {week:weekCards, recipes:recipeLibrary, groceries:groceryList, prep};
  return sectionIntro("Lunch plan", "5 Days of High-Protein Asian Lunches", "Pick one lunch per day. Your grocery list and prep schedule update when you swap a meal.", "bowl") +
    '<section class="wrap page-body"><div class="plan-summary"><div>' + chip("5 days","bowl") + chip("10 recipes","jar") + chip(avg + " g average protein","flame") + '</div><div class="count-control">' + icon("people") + '<span>Portions per day</span>' + counter("week",portions,8,"portions per day") + '</div></div><div class="plan-tabs" aria-label="Lunch plan views">' +
    tabs.map(([id,name,img]) => '<button data-week-tab="' + id + '" aria-pressed="' + (id === weekTab) + '">' + icon(img,18) + ' ' + name + '</button>').join("") +
    '</div><div class="plan-panel" id="plan-' + weekTab + '">' + panels[weekTab]() + '</div></section>';
}

const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g,"");
const cutRoute = (animal, cut) => "#meat/" + animal.id + "/" + slug(cut[1]);
function externalRecipe([name, url]) {
  const label = name ?? byId(allRecipes, url.split("/")[1])?.name;
  return '<a class="text-link" href="' + url + '">' + label + ' ' + icon("arrow-up",15) + '</a>';
}

function fishDirectory(active) {
  return '<section id="fish-guide" class="fish-guide" aria-labelledby="fish-title"><div class="fish-intro"><h2 id="fish-title">Fish directory</h2><p>Compare ' + fish.length + ' kinds of fish. Each entry has buying tips, cooking methods, and five recipe links.</p></div>' +
    '<div class="fish-controls"><label class="field-search">' + icon("search",18) + '<input id="fish-search" type="search" placeholder="Try sablefish, halibut, or tuna" aria-label="Search types of fish" autocomplete="off"></label><label>Texture &amp; form <select id="fish-filter" aria-label="Filter fish by texture or form"><option value="">All fish</option>' + Object.entries(fishGroups).map(([key,label])=>'<option value="' + key + '">' + label + '</option>').join("") + '</select></label></div>' +
    '<p id="fish-count" class="reference" aria-live="polite">' + fish.length + ' kinds of fish</p><div class="fish-grid">' + fish.map(item=>'<details class="fish-card" id="fish-' + item.id + '" data-fish="' + item.id + '"' + (active === item.id ? ' open' : '') + '><summary><strong>' + item.name + '</strong><small>' + fishGroups[item.group] + '</small></summary>' + reading(item.name) + '<div class="fish-detail"><p><strong>Choose</strong> ' + item.buy + '</p><p><strong>Cook</strong> ' + item.cook + '</p><h3>5 recipes to try</h3><p>Use this fish in the linked method and adjust for thickness.</p><ul>' + item.recipes.map(([title,url])=>'<li><a href="' + url + '">' + title + '</a></li>').join("") + '</ul></div></details>').join("") +
    '</div><p class="reference">Cook fish to 145°F / 63°C. For self-caught fish, check local advisories. <a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures">FoodSafety.gov temperatures</a> · <a href="https://www.fda.gov/food/consumers/advice-about-eating-fish">FDA fish and mercury advice</a></p></section>';
}

function updateFishSearch() {
  const query = view.querySelector("#fish-search").value;
  const group = view.querySelector("#fish-filter").value;
  let count = 0;
  for (const item of fish) {
    const visible = (!group || item.group === group) && matchesText(query,[ingredientTerms(item.name),fishGroups[item.group],item.buy,item.cook].join(" "));
    view.querySelector("#fish-" + item.id).hidden = !visible;
    if (visible) count++;
  }
  view.querySelector("#fish-count").textContent = count ? count + (count === 1 ? " kind of fish" : " kinds of fish") : "No fish match. Try another name or a different filter.";
}

function meatPage(animal, active, fishId) {
  const [zone,name,method,choose,prepare,temp,reference] = active;
  return sectionIntro("Meat guide", "At the butcher counter", "Choose a protein and tap a cut to compare what to buy, how to cook it, and which recipe to start with.", "knife") +
    '<section class="wrap page-body"><div class="pills species" aria-label="Choose a protein">' + meats.map(m => '<a href="#meat/' + m.id + '" ' + (animal === m ? 'aria-current="page"' : '') + '>' + m.name + '</a>').join("") +
    (animal.id === "seafood" ? '<a href="#meat/seafood/fish">Fish directory</a>' : '') + '</div><div class="meat-layout"><article class="map-panel"><div class="map-head"><h2>' + animal.name + ' cuts</h2><p>' + animal.summary + '</p></div><div class="animal-map"><canvas id="cut-map" width="1060" height="510" aria-hidden="true"></canvas></div><div class="map-legend">' +
    animal.zones.map(([region], index) => '<a href="' + cutRoute(animal,animal.cuts.find(c => c[0] === region)) + '" ' + (zone === region ? 'aria-current="true"' : '') + '><span>' + (index+1) + '</span>' + region + '</a>').join("") + '</div></article>' +
    '<article class="cut-detail"><div class="eyebrow"><i></i> ' + (zone || animal.name).toUpperCase() + '</div><h2>' + name + '</h2>' + reading(name) + chip(method,"flame") +
    '<div class="cut-facts"><div><h3>What to buy</h3><p>' + choose + '</p></div><div><h3>How to cook it</h3><p>' + prepare + '</p></div><div><h3>Safe minimum</h3><p>' + temp + '</p></div></div><div class="related"><h3>Try it in the kitchen</h3>' + externalRecipe(reference) + '</div></article></div>' +
    '<div class="all-cuts"><h2>Explore all ' + animal.name.toLowerCase() + ' cuts</h2><div class="pills">' + animal.cuts.map(cut => '<a href="' + cutRoute(animal,cut) + '" ' + (cut === active ? 'aria-current="true"' : '') + '>' + cut[1] + '</a>').join("") + '</div><p class="reference">Cut references and safety guidance · ' + externalRecipe(animal.reference) + ' · <a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures">FoodSafety.gov</a></p></div>' + (animal.id === "seafood" ? fishDirectory(fishId) : '') + '</section>';
}
function drawMeat(animal, active) {
  const canvas = document.querySelector("#cut-map");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(2,2);
  const outline = new Path2D(animal.outline);
  ctx.fillStyle = "#f4e2d4";
  ctx.strokeStyle = "#9f6b58";
  ctx.lineWidth = 2.2;
  ctx.fill(outline); ctx.stroke(outline);
  for (const [i,[zone,path,x,y]] of animal.zones.entries()) {
    const region = new Path2D(path);
    ctx.fillStyle = active[0] === zone ? animal.color : ["#e8b9a4","#edc7ae","#ead6b4"][i % 3];
    ctx.fill(region);
    ctx.strokeStyle = "#fff4e8";
    ctx.lineWidth = 1.35;
    ctx.stroke(region);
    ctx.beginPath(); ctx.arc(x,y,9,0,2*Math.PI);
    ctx.fillStyle = active[0] === zone ? "#fff8ee" : "#f9e7d8";
    ctx.fill();
    ctx.fillStyle = "#513629";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.font = "bold 10px sans-serif";
    ctx.fillText(i+1,x,y+0.5);
  }
  ctx.strokeStyle = "#976e5d"; ctx.lineWidth = 2; ctx.lineCap = "round";
  animal.accents.forEach(path => ctx.stroke(new Path2D(path)));
  const spot = event => {
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX-bounds.left) * canvas.width / bounds.width;
    const y = (event.clientY-bounds.top) * canvas.height / bounds.height;
    return animal.zones.find(([,path]) => ctx.isPointInPath(new Path2D(path),x,y))?.[0];
  };
  canvas.addEventListener("pointermove", event => { canvas.style.cursor = spot(event) ? "pointer" : "default"; });
  canvas.addEventListener("click", event => {
    const zone = spot(event);
    if (zone) location.hash = cutRoute(animal, animal.cuts.find(c => c[0] === zone));
  });
}

function nutrition(estimate) {
  const [protein,carbs,fat,kcal] = estimate.map(Math.round);
  return '<div class="macro-grid" aria-label="Estimated macros per serving">' +
    [[kcal,"Calories"],[protein + " g","Protein"],[carbs + " g","Carbs"],[fat + " g","Fat"]].map(([value,label]) => '<div><strong>' + value + '</strong><span>' + label + '</span></div>').join("") +
    '</div><p class="reference">Estimates per serving from typical ingredient values. Brands and substitutions vary. <a href="https://fdc.nal.usda.gov/">USDA FoodData Central</a></p>';
}

function recipeVideo(r) {
  if (r.id === "hong-kong-borscht") return '<p><a class="text-link" href="https://www.instagram.com/reels/DbXEf6TMns2/">Watch Hong Kong borscht on Instagram ↗</a></p>';
  const video = mealVideos[r.id] ?? savedRecipeVideos[r.id];
  return video ? videoPanel(video,"Cooking video") : "";
}

function videoPanel(video,heading) {
  const { id, title, short, note } = video;
  const watch = "https://www.youtube.com/" + (short ? "shorts/" + id : "watch?v=" + id);
  return '<section class="recipe-inspiration recipe-video" aria-label="' + heading + '"><h3>' + heading + '</h3>' + (heading === title ? "" : '<p>' + title + '</p>') +
    (note ? '<p>' + note + '</p>' : '') + '<div class="recipe-video-frame' + (short ? ' recipe-video-short' : '') + '">' +
    '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&amp;playsinline=1" title="' + title +
    '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></div>' +
    '<a class="text-link" href="' + watch + '">Open in YouTube ' + icon("arrow-up",15) + '</a></section>';
}

function recipeSource(r) {
  if (r.template) return '<div class="recipe-inspiration"><h3>Weekly templates</h3><p>This recipe is portioned for the high-protein meal templates. Estimates use typical ingredient values. Check the labels on your own groceries.</p></div>';
  if (r.region) {
    const links = [r.reference, ...(r.photoCredit ?? [])].filter(([,url])=>!r.sources?.some(s=>s.url===url));
    return '<div class="recipe-inspiration"><h3>' + chineseRegions[r.region] + '</h3><p>' + r.inspiration + ' This is a Mise home-kitchen adaptation.</p><div class="recipe-source-links">' + links.map(([label,url]) => '<a href="' + url + '">' + label + '</a>').join("") + '</div></div>';
  }
  if (!r.restaurant) {
    const source = r.source && !r.sources?.some(s=>s.url===r.source[2]) ? '<a class="text-link" href="' + r.source[2] + '">' + r.source[1] + ' · ' + r.source[0] + ' ' + icon("arrow-up",15) + '</a>' : "";
    return '<div class="related source-note"><p>This recipe is a Mise home-kitchen adaptation.</p>' + source + '</div>';
  }
  return '<div class="recipe-inspiration"><h3>Restaurant inspiration</h3><p>' + r.inspiration + ' This is a Mise home-kitchen adaptation.</p><div class="recipe-source-links">' +
    [...(r.menu ? [r.menu] : []), ...restaurants[r.restaurant].sources].map(([label,url]) => '<a href="' + url + '">' + label + '</a>').join("") + '</div></div>';
}

function mealRecipeLink(r) {
  const source = mealSources[r.id];
  return source && !r.sources?.some(s=>s.url===source[1]) ? '<p class="reference"><a href="' + source[1] + '">' + source[0] + '</a></p>' : "";
}

const fiveSpiceIngredientPhotos = new Map([
  ["Boneless, skinless chicken breasts (about 680 g total)", "chicken"],
  ["Chinese five-spice powder", "five-spice"],
  ["Light soy sauce", "soy-sauce"],
  ["Fish sauce", "fish-sauce"],
  ["Honey or brown sugar", "brown-sugar"],
  ["Garlic, minced", "garlic"],
  ["Fresh ginger, grated or finely minced", "ginger"],
  ["Neutral cooking oil (avocado, canola, or vegetable)", "oil"],
  ["Freshly ground black pepper", "black-pepper"]
]);

function recipeIngredientList(recipe, scale) {
  const flatLay = recipe.id === "five-spice-chicken-breast";
  const items = recipeIngredients(recipe).map(([amount, unit, label]) => {
    const photo = flatLay && fiveSpiceIngredientPhotos.get(label);
    const image = photo ? '<img src="assets/ingredients/' + photo + '.webp" alt="" width="300" height="220">' : '';
    const name = photo === "chicken" ? "Boneless, skinless chicken breasts" : label;
    const quantity = measure(amount * scale, unit) + (photo === "chicken" ? " · about " + Math.round(680 * scale) + " g" : "");
    return '<li' + (photo === "chicken" ? ' class="ingredient-main"' : '') + '>' + image +
      '<span>' + name + '</span><strong>' + quantity + '</strong>' + reading(label) + '</li>';
  });
  return '<ul class="' + (flatLay ? "ingredient-flat-lay" : "measure-list") + '">' + items.join("") + '</ul>';
}

function recipeIngredientSection(r) {
  if (r.web) return publisherIngredients(r,recipePortions,{measure,counter,limit:recipePortionLimit});
  const scale = recipePortions / (r.servings ?? 1);
  const yieldNote = r.pieces ? '<p class="reference recipe-yield">Makes about ' + Math.round(r.pieces * scale) + ' pieces</p>' : '';
  return '<div class="recipe-ingredients"><h3>Ingredients</h3><div class="count-control"><span>Servings</span>' + counter("recipe",recipePortions,recipePortionLimit,"servings") + '</div></div><p class="canto-guide">Tap to listen. Cantonese uses Jyutping and Mandarin uses Pinyin.</p>' + yieldNote + recipeIngredientList(r, scale);
}

const savedNoteStatus = "Notes save automatically in this browser.";
function recipeNoteSection() {
  return `<section class="personal-note" aria-labelledby="personal-note-title">
    <h3 id="personal-note-title"><label for="personal-note">My notes</label></h3>
    <textarea id="personal-note" rows="4" aria-describedby="personal-note-status" placeholder="What worked? What would you change next time?"></textarea>
    <div class="personal-note-actions"><button class="button light" type="button" data-copy-note>${icon("copy",16)} Copy notes</button>
    <p id="personal-note-status" role="status">${savedNoteStatus}</p></div>
    <p class="draft-message" role="status" data-draft-message hidden>Copy your notes or try editing again. Your latest changes are still unsaved.</p>
  </section>`;
}

function cookingSection(r, version) {
  const estimate = version === "original" ? estimatedNutrition(r) : estimatedVersionNutrition(r.displayItems,r.servings ?? 1);
  const variation = r.variation && byId(allRecipes,r.variation);
  return '<p class="recipe-description">' + r.desc + '</p><div class="recipe-meta">' + chip(duration(r.time) + (r.active ? " total" : ""),"clock") +
    (r.active ? chip(duration(r.active) + " hands-on") : "") + chip(r.animal,"bowl") + '</div>' +
    (variation ? '<p class="reference">Another method · <a class="text-link" href="' + recipeRoute(variation) + '">' + variation.name + '</a></p>' : '') +
    (estimate ? nutrition(estimate) : version === "fitness" ? '<p class="reference">Macro estimate unavailable for this version.</p>' : '') +
    (version !== "original" && returnRoute === "plan" ? '<p class="reference recipe-plan-portion">The calendar uses Original recipe quantities.</p>' : '') +
    '<div class="recipe-columns"><section data-recipe-ingredients>' + recipeIngredientSection(r) + '</section><section><h3>Method</h3><ol class="steps">' +
    r.steps.map(step => '<li>' + step + '</li>').join("") +
    '</ol>' + (r.servings ? '' : '<p class="reference">For larger batches, sear in batches to avoid crowding the pan.</p>') + '</section></div>';
}

function creatorCaption(r, video) {
  if (!video) return "";
  const primary = r.web && r.sources[0] === video;
  const note = !primary ? "This demonstration is an alternate version. Groceries follow the ingredients below." :
    video.note ?? (video.site === "ding" ? "Mise suggests the quantities and timing for this home version of Chef Lee’s TVB dish." :
      "Ingredients from W2 Kitchen’s video description. Steps adapted by Mise.");
  const reference = video.reference ? ' <a target="_blank" rel="noopener noreferrer" href="'+video.reference+'">Avec Eric recipe ↗</a>' : '';
  return '<p class="creator-caption"><strong>'+video.alias+'</strong> '+note+reference+'</p>';
}

function showRecipe(r) {
  const place = restaurants[r.restaurant];
  const video = r.sources?.find(isCreatorVideo);
  const watch = video ? '<button class="watch-creator" type="button" data-watch-creator="'+new URL(video.url).searchParams.get("v")+'">'+
    icon("play",16)+' Watch '+publishers[video.site]+'</button>' : "";
  const byline = r.web ? sourceNames(r).join(" · ") : place ? place.name + " · " + place.place : r.origin ? r.origin + " · " + r.cuisine : r.cuisine;
  displayedVersion = "original";
  displayedRecipe = r;
  const versionOptions = [["original","Original"],["restaurant","Restaurant-style"],["fitness","Fitness"]];
  const versions = versionOptions.filter((option, index) => index === 0 || recipeVersions[r.id]?.[index - 1]).map(([value,label]) => '<button type="button" data-recipe-version="' + value + '" aria-pressed="' + (value === displayedVersion) + '" aria-controls="recipe-cooking">' + label + '</button>').join("");
  const cooking = r.web ? cookingCard(r,recipePortions,{measure,counter,duration,limit:recipePortionLimit}) : '<div id="recipe-cooking">' + cookingSection(r,displayedVersion) + '</div>' + recipeVideo(r);
  const links = sourceLinks(r,duration,icon,new URLSearchParams(returnRoute.split("?")[1]).get("source"));
  const notes = r.web ? "" : '<div class="recipe-notes"><div class="sage"><h3>Substitutions</h3><p>' + (r.swap ?? "Adjust the seasoning to taste.") + '</p></div><div class="gold"><h3>Storage & reheating</h3><p>' + (r.store ?? '') +
    '</p><p>Chill within 2 hours, use within 3–4 days or freeze, and reheat cooked leftovers to 165°F / 74°C.</p></div></div>' + recipeSource(r) + mealRecipeLink(r);
  recipeDialog.innerHTML = '<div class="recipe-cover">' + dishPhoto(r,false) + watch + '<button class="icon-button" type="button" data-close aria-label="Close recipe">' + icon("x") + '</button></div><div class="recipe-content"><div class="eyebrow"><i></i> ' + byline.toUpperCase() + '</div><h2 id="recipe-title">' + r.name + '</h2>' +
    '<div class="recipe-toolbar">' + (recipeVersions[r.id]?.some(Boolean) ? '<div class="recipe-version-picker" role="group" aria-label="Recipe version">' + versions + '</div>' : "") +
    '<div class="recipe-personal-actions"><button class="button dark" type="button" data-cook>' + icon("play",15) + ' Cook mode</button>' + planButton(r, "Add to week") + favoriteButton(r,favoriteIds().has(r.id)) +
    '<button class="button light recipe-tried" type="button" data-tried-recipe="' + r.id + '" aria-pressed="' + triedIds().has(r.id) + '">' + icon("check",16) + ' Tried it</button>' +
    '<button class="button light" type="button" data-rate>Rate</button><button class="button light note-jump" type="button" data-jump-note aria-controls="personal-note">' + icon("note",16) + ' My notes</button></div></div><p class="reference" data-favorite-error role="status" hidden></p>' +
    '<p class="reference" role="status" data-cook-status></p>' + creatorCaption(r,video) + (r.web ? cooking + links : links + cooking) + ratingSection(r,read) + recipeNoteSection() + notes +
    (r.sauce ? '<a class="text-link recipe-sauce" href="#sauces/' + r.sauce + '">Related sauce calculator</a>' : '') + '</div>';
  recipeDialog.scrollTop = 0;
  const note = read(recipeNoteKey(r), "");
  recipeDialog.querySelector("#personal-note").value = note;
  recipeDialog.querySelector("[data-copy-note]").disabled = !note.trim();
  recipeDialog.dataset.draft = "false";
  if (!recipeDialog.open) recipeDialog.showModal();
  if (r.web) showDirections(recipeDialog,r);
}

const potatoHack = {
  id:"Ha_vxdJm3ls", short:true, title:"Potato hack that’s actually genius", note:"Ahmad Noori · @dr.vegann"
};

const entries = [
  {title:"Asian grocery haul",kind:"Shopping list",link:"#haul",desc:"Three recipes for a 160 g protein day",terms:"160g protein meals breakfast lunch dinner grocery shopping list asian market ingredients"},
  {title:"Weekly Asian grocery haul",kind:"Shopping list",link:"#haul/week",desc:"Seven days of recipes and groceries for one",terms:"160g 160 g protein 1120 high protein week 7 days meal prep shopping list ingredients"},
  {title:potatoHack.title,kind:"Video",link:"#nutrition/food-hacks/potato-hack",desc:potatoHack.note,terms:"potatoes food hack YouTube Shorts"},
  ...nutritionSections.map(item=>({title:item.label,kind:"Guide",link:"#nutrition" + (item.id === "basics" ? "" : "/" + item.id),desc:item.description,terms:item.terms})),
  {title:"This Week", kind:"Planner", link:"#plan", desc:"Weekly meal calendar", terms:"schedule breakfast lunch dinner recipe ingredient match what can i cook"},
  {title:"Breakfast meals", kind:"Recipes", link:"#restaurants/breakfast", desc:"Breakfast recipes you can add to the meal planner", terms:"Japanese Korean English Vietnamese Filipino breakfast"},
  {title:"Black sesame recipes", kind:"Recipes", link:"#restaurants/black-sesame", desc:"Black sesame recipes and seven saved videos", terms:"tang yuan cookies soup milk dessert youtube"},
  {title:"Saved recipes", kind:"Recipes", link:"#restaurants/saved-recipes", desc:"Recent recipe additions, cooking videos, and links", terms:"tempura beef cookies shrimp cheung fun oxtail pickles"},
  {title:"Favorites", kind:"Recipes", link:"#restaurants/favorites", desc:"Your saved recipes", terms:"bookmarks favorites saved marked"},
  {title:"Cooking levels",kind:"Recipes",link:"#restaurants/levels",desc:"Chinese, Japanese, and Korean recipes from easier to harder",terms:"difficulty beginner cooking paths"},
  {title:"Want to Cook", kind:"Recipes", link:"#restaurants/want-to-cook", desc:"Recipes to try next", terms:"wishlist recipes to try"},
  {title:"Italian recipes", kind:"Recipes", link:"#restaurants/italian", desc:"Polenta, pasta, Tuscan soup, and more", terms:"italian regional cooking"},
  {title:"Asian fusion", kind:"Recipes", link:"#restaurants/fusion", desc:"Home adaptations from notable restaurants", terms:"fine dining nikkei bay area asian fusion"},
  {title:"Grocery guide", kind:"Guide", link:"#pantry/groceries", desc:"Vegetables, meats, seafood, and where to shop", terms:"shopping markets grocery stores where to buy"},
  ...allRecipes.map(r => {
    const info = recipeSearchData(r);
    const details = [recipeContext(r), r.time && duration(r.time), r.template && Math.round(r.nutrition[0]) + " g protein",
      restaurants[r.restaurant]?.place, Number.isInteger(r.day) && macros(r)[0] + " g protein"];
    return {title:r.name,kind:"Recipe",link:recipeRoute(r),desc:details.filter(Boolean).join(" · "),recipe:info};
  }),
  ...sauces.map(s => ({title:s.name, kind:"Sauce", link:"#sauces/" + s.id, desc:s.cuisine + " · " + sauceUses[s.use] + " · " + s.time + " min", terms:s.items.map(([name]) => ingredientTerms(name)).join(" ") + " " + s.use})),
  ...pantryIndex.map(({name,desc,swap,cuisine,link}) => ({title:name,kind:"Pantry",link,desc:cuisine + " pantry · " + desc,terms:swap})),
  ...groceryGuide.map(item => ({title:item.name,kind:"Grocery",link:"#pantry/groceries/" + normalizeText(item.name).replaceAll(" ","-"),desc:item.category + " · " + item.tip,terms:item.aliases.join(" ")})),
  ...meats.flatMap(m => m.cuts.map(c => ({title:c[1], kind:"Meat cut", link:cutRoute(m,c), desc:m.name + " · " + c[2], terms:c.slice(3,5).join(" ")}))),
  ...fish.map(item=>({title:item.name,kind:"Fish",link:"#meat/seafood/fish-" + item.id,desc:fishGroups[item.group] + " · 5 recipe links",terms:item.buy + " " + item.cook + " seafood"}))
];
for (const item of entries) {
  if (item.recipe) continue;
  item.titleKey = normalizeText(item.title);
  item.searchable = normalizeText([ingredientTerms(item.title),item.kind,item.desc,item.terms].join(" "));
}
function search() {
  const query = normalizeText(searchInput.value);
  const tokens = query.split(" ").filter(Boolean);
  const results = tokens.length ? entries.map(item => {
    const title = item.titleKey;
    const score = item.recipe ? matchRecipe(item.recipe,query,tokens) :
      tokens.every(token=>item.searchable.includes(token)) ?
        (title === query ? 10 : title.startsWith(query) ? 8 : title.includes(query) ? 7 : 1) : 0;
    return {item,score};
  }).filter(result => result.score).sort((a,b) => b.score-a.score).map(result => result.item) : ["Seolleongtang","Pork & Shrimp Siu Mai","Teriyaki glaze","Flank steak"].map(title => entries.find(e => e.title === title));
  searchStatus.textContent = query ? results.length + (results.length === 1 ? " result" : " results") + (results.length > 24 ? " · showing first 24" : "") : "Popular in the guide";
  searchResults.innerHTML = results.length ? results.slice(0,24).map(r => '<a href="' + r.link + '" class="search-result"><span class="result-kind">' + r.kind + '</span><span><strong>' + r.title + '</strong><small>' + r.desc + '</small></span>' + icon("arrow-up",16) + '</a>').join("") :
    '<p class="empty">No matches. Try a shorter ingredient or a cut name.</p>';
}
function openSearch(query = "") {
  if (!searchDialog.open) searchDialog.showModal();
  searchInput.value = query;
  search();
  searchInput.focus();
}
searchInput.addEventListener("input", search);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === "ArrowDown") {
    const link = searchResults.querySelector("a");
    if (!link) return;
    event.preventDefault();
    if (event.key === "Enter") link.click(); else link.focus();
  }
});
searchResults.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  searchDialog.close();
  if (location.hash === link.hash) renderRoute(true);
});

function renderRoute(reset = false, requestedFocus = "") {
  const [section, id, sub] = location.hash.slice(1).split("?")[0].split("/");
  if (cookDialog.open) cookDialog.close();
  const route = ["today","plan","home","restaurants","pantry","sauces","lunches","meat","nutrition","haul"].includes(section) ? section : "today";
  if (section === "recipe") {
    const r = byId(allRecipes,id);
    if (r) {
      if (!currentRoute) {
        const collectionRoute = r.web ? "#restaurants" : r.collection ? "#restaurants/" + r.collection : null;
        history.replaceState(null,"",collectionRoute ?? (r.region ? "#restaurants/china/" + r.region : (r.restaurant || homeCollection.includes(r)) ? "#restaurants" : "#lunches"));
        renderRoute(true);
        history.replaceState(null,"",recipeRoute(r));
      }
      if (recipeToOpen !== r) {
        returnRoute = currentRoute;
        recipePortions = plannedPortion?.hash === location.hash ? plannedPortion.servings : r.servings ?? (currentRoute.startsWith("lunches") ? portions : 1);
        recipePortionLimit = Math.max(r.web ? 12 : 8,Math.ceil(recipePortions));
        plannedPortion = undefined;
        recipeToOpen = r;
      }
      showRecipe(r);
      document.title = r.name + " — Mise";
      return;
    }
  }
  const closedRecipe = recipeToOpen;
  recipeToOpen = null;
  if (recipeDialog.open) recipeDialog.close();
  const hash = section === route ? location.hash.slice(1) : route;
  const viewChanged = currentRoute.split("?")[0].split("/")[0] !== route;
  const restoringRecipe = closedRecipe && currentRoute === hash;
  currentRoute = hash;
  hero.hidden = route !== "home";
  if (restoringRecipe && route === "today" && (id==="tonight" || id==="soon") &&
      view.querySelector("#daily-page")?.dataset.date===dateKey(new Date())) {
    document.title = "Cook tonight — Mise";
    return;
  }
  if (restoringRecipe && route === "plan") {
    document.title = "This Week — Mise";
    return;
  }
  if (restoringRecipe && route === "restaurants" && view.querySelector("#library-results")) {
    document.title = "Recipe library — Mise";
    return;
  }
  let markup = "";
  let haul;
  let animal;
  let active;
  let target;
  if (route === "today") {
    markup = '<section class="wrap daily" id="daily-page"></section>';
  } else if (route === "plan") {
    markup = plannerPage(icon);
  } else if (route === "haul") {
    haul = buildHaul(id === "week" ? 7 : 1);
    markup = haulPage(haul,{icon,dishPhoto,recipeRoute});
  } else if (route === "nutrition") {
    markup = nutritionPage(id, id === "food-hacks" ? videoPanel(potatoHack,"Potato hack") : "");
    if (id === "food-hacks" && sub === "potato-hack") target = "#potato-hack";
  } else if (route === "restaurants") {
    markup = restaurantPage(id,sub);
  } else if (route === "pantry" && id === "groceries") {
    markup = sectionIntro("Pantry","Grocery guide","Find " + groceryGuide.length + " ingredients by cuisine, type, and store.", "basket") + groceryGuidePage(icon);
  } else if (route === "pantry") {
    const item = byId(pantry,id);
    if (item) {
      cuisine = item.id;
      if (reset && pantryRegion !== "All" && item.region !== pantryRegion) pantryRegion = "All";
    }
    const pantryFocus = item && /^\d+$/.test(sub) && Number(sub) < item.staples.length ? Number(sub) : null;
    markup = pantryPage();
    if (pantryFocus !== null) target = "#ingredient-" + pantryFocus;
  } else if (route === "sauces") {
    if (reset && byId(sauces,id)) {
      sauceFilter = sauceCuisine = "All";
      sauceQuery = "";
    }
    markup = saucePage(id);
    if (byId(sauces,id)) target = "#sauce-" + id;
  } else if (route === "lunches") {
    if (reset) weekTab = ["recipes","groceries","prep"].includes(id) ? id : "week";
    markup = lunchPage();
  } else if (route === "meat") {
    animal = byId(meats,id) ?? meats[0];
    active = animal.cuts.find(c => slug(c[1]) === sub) ?? animal.cuts[0];
    const fishId = animal.id === "seafood" && sub?.startsWith("fish-") ? byId(fish,sub.slice(5))?.id : undefined;
    if (fishId) target = "#fish-" + fishId;
    else if (animal.id === "seafood" && sub === "fish") target = "#fish-guide";
    markup = meatPage(animal,active,fishId);
  } else {
    markup = home();
  }
  view.innerHTML = markup;
  if (route==="today") showToday(view.querySelector("#daily-page"),{
    index:dailyIndex,recipes:allRecipes,ingredients:recipeIngredients,read,write,notice,icon,dishPhoto,numberLabel,
    duration,weekRecipes,triedIds,favoriteIds
  },id);
  planner = route === "plan" ? mountPlanner(view.querySelector("#planner-page"), allRecipes, {icon, read, write, notice, recipeIngredients, recipeRoute, dishPhoto, duration, weekRecipes, numberLabel, measure, copyText, favoriteIds, triedIds}) : null;
  if (route === "restaurants" && view.querySelector("#library-results")) {
    const first = byId(allRecipes,"lions-head-meatballs");
    const linked = allRecipes.filter(r=>r.web);
    const ordered = [first,...linked.slice(0,11),...localRecipes.filter(r=>r!==first),...linked.slice(11)];
    mountRecipeBrowser(view,ordered,(rows,source)=>restaurantCards(rows,favoriteIds(),true,source),path=>{
      currentRoute = path;
      history.replaceState(null,"","#"+path);
    });
  }
  if (route === "plan" && id === "add") {
    const meal = byId(allRecipes,sub);
    currentRoute = "plan";
    history.replaceState(null,"","#plan");
    if (meal) planner.openSchedule(meal,plannedServings);
    plannedServings=undefined;
  }
  if (route==="plan" && ["smart","pick","groceries"].includes(id)) {
    currentRoute="plan";
    history.replaceState(null,"","#plan");
    if (id==="smart") planner.openSmart();
    if (id==="pick") planner.pickToday(sub);
    if (id==="groceries") {
      planner.groceries();
      reset=false;
    }
  }
  if (haul) mountHaul(view.querySelector("#haul-page"),haul,{read,write,notice,measure,stopReading});
  if (route === "plan" && id === "haul") {
    planner.openTemplates("asian-haul");
    currentRoute = "plan";
    history.replaceState(null,"","#plan");
  }
  if (route === "pantry" && id === "groceries") mountGroceryGuide(view.querySelector("#grocery-guide"),(sub ?? "").replaceAll("-"," "));
  if (route === "sauces") view.querySelector("#sauce-search").value = sauceQuery;
  if (animal) drawMeat(animal,active);
  document.querySelectorAll(".bar nav a").forEach(link => {
    if (link.hash === "#" + route) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  document.title = ({"today":id==="tonight"||id==="soon"?"Cook tonight — Mise":"Today — Mise","plan":"This Week — Mise","haul":"Asian grocery haul — Mise","home":"Mise — The home cook’s field guide","restaurants":"Recipe library — Mise","pantry":"Pantry staples — Mise","sauces":"Sauce calculator — Mise","lunches":"5 Days of High-Protein Asian Lunches — Mise","meat":"Meat & cuts — Mise","nutrition":"Nutrition & longevity — Mise"})[route];
  if (route === "restaurants" && id === "breakfast") document.title = "Breakfast meals — Mise";
  if (route === "restaurants" && id === "black-sesame") document.title = "Black sesame recipes — Mise";
  if (route === "restaurants" && id === "saved-recipes") document.title = "Saved recipes — Mise";
  if (route === "restaurants" && id === "favorites") document.title = "Favorites — Mise";
  if (route === "restaurants" && id === "italian") document.title = "Italian recipes — Mise";
  if (route === "restaurants" && id === "fusion") document.title = "Asian fusion — Mise";
  if (route === "pantry" && id === "groceries") document.title = "Grocery guide — Mise";
  if (route === "nutrition" && ["food-hacks","protein-orders"].includes(id)) {
    document.title = nutritionSections.find(item=>item.id === id).label + " — Mise";
  }
  if (requestedFocus) view.querySelector(requestedFocus)?.focus({preventScroll:true});
  if (restoringRecipe) {
    const recipeLink = view.querySelector('a[href="' + recipeRoute(closedRecipe) + '"]');
    (recipeLink ?? view.querySelector('[href="#restaurants/favorites"][aria-current="page"]'))?.focus({preventScroll:true});
  }
  if (haul && !viewChanged && !restoringRecipe) view.querySelector(".haul-range [aria-current]").focus({preventScroll:true});
  if (route === "nutrition" && !viewChanged && !restoringRecipe) view.querySelector('.health-nav a[aria-current="page"]')?.focus({preventScroll:true});
  if (reset && route==="today" && !restoringRecipe) window.scrollTo(0,0);
  if (reset && target) {
    const el = view.querySelector(target);
    el?.classList.add("target");
    el?.scrollIntoView({block:"start"});
  } else if (reset && viewChanged) {
    window.scrollTo(0,0);
  }
}
window.addEventListener("hashchange", () => {
  stopReading();
  renderRoute(true);
});
window.addEventListener("pagehide", stopReading);
document.addEventListener("close", stopReading, true);
window.addEventListener("storage", event => {
  if (currentRoute==="today" && !document.querySelector("dialog[open]") && !view.querySelector(".add-task:not([hidden])") &&
    (event.key===null || /^mise-(?:meal-calendar|week|protein-goal|reviews|inventory|prep-|tried-recipes)/.test(event.key))) {
    selected=Object.assign({},read("week",{}));
    renderRoute(false);
  }
  if (event.key === "mise-" + favoriteRecipesKey || event.key === null) refreshFavorites();
  if (event.key === "mise-" + triedRecipesKey || event.key === null) refreshTried();
});
mountCooking(recipeDialog,cookDialog,{read,write,triedIds,refreshTried,current:()=>displayedRecipe,icon,stopReading});
function refreshDay() {
  const page=view.querySelector("#daily-page");
  if (page && !document.hidden && !document.querySelector("dialog[open]") && page.dataset.date!==dateKey(new Date())) renderRoute(false);
}
document.addEventListener("visibilitychange",refreshDay);
window.addEventListener("pageshow",refreshDay);
setInterval(refreshDay,60000);
recipeDialog.addEventListener("close", () => {
  if (!recipeDialog.open) recipeDialog.querySelectorAll("iframe").forEach(frame=>frame.remove());
  if (location.hash.startsWith("#recipe/") && !recipeDialog.open) location.hash = returnRoute;
});
recipeDialog.addEventListener("input", event => {
  if (event.target.id !== "personal-note") return;
  const value = event.target.value;
  const saved = write(recipeNoteKey(recipeToOpen), value);
  recipeDialog.dataset.draft = String(!saved);
  recipeDialog.querySelector("[data-copy-note]").disabled = !value.trim();
  if (saved) recipeDialog.querySelector("[data-draft-message]").hidden = true;
  const status = recipeDialog.querySelector("#personal-note-status");
  const message = saved ? savedNoteStatus : "Couldn’t save in this browser. Copy your notes to keep them.";
  if (status.textContent !== message) status.textContent = message;
});
recipeDialog.addEventListener("click", event => {
  const version = event.target.closest("[data-recipe-version]");
  if (version && version.dataset.recipeVersion !== displayedVersion) {
    stopReading();
    displayedVersion = version.dataset.recipeVersion;
    displayedRecipe = recipeVersion(recipeToOpen,displayedVersion,recipeIngredients(recipeToOpen));
    for (const option of recipeDialog.querySelectorAll("[data-recipe-version]")) option.setAttribute("aria-pressed",String(option === version));
    recipeDialog.querySelector("#recipe-cooking").innerHTML = cookingSection(displayedRecipe,displayedVersion);
  }
  const button = event.target.closest("[data-jump-note], [data-copy-note]");
  if (!button) return;
  const note = recipeDialog.querySelector("#personal-note");
  if (button.hasAttribute("data-jump-note")) {
    note.scrollIntoView({block:"center"});
    note.focus({preventScroll:true});
    return;
  }
  const status = recipeDialog.querySelector("#personal-note-status");
  copyText(note,status,recipeDialog.dataset.draft === "true" ? "Copied. Your notes are still unsaved here." : undefined);
});

for (const dialog of [searchDialog, recipeDialog]) {
  dialog.addEventListener("click", event => {
    if (event.target.closest("[data-close]") || event.target === dialog) dialog.close();
  });
}
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName) && !document.querySelector("dialog[open]")) {
    event.preventDefault();
    openSearch();
  }
});

function escapeDialog(event, dialog) {
  event.preventDefault();
  if (dialog.dataset.draft === "true") {
    dialog.querySelector("[data-draft-message]")?.removeAttribute("hidden");
  } else dialog.close();
}
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.isComposing) return;
  if (moreNav.open) { moreNav.open=false;moreNav.querySelector("summary").focus();return; }
  if (cookDialog.open) { event.preventDefault();cookDialog.querySelector("[data-exit]").click();return; }
  const dialog = document.querySelector("dialog[open]");
  if (dialog) escapeDialog(event,dialog);
}, true);
document.addEventListener("cancel", event => {
  if (!event.defaultPrevented && event.target.matches("dialog[open]")) escapeDialog(event,event.target);
}, true);
document.addEventListener("input", event => {
  if (event.target.id === "pantry-search") updatePantrySearch(event.target);
  if (event.target.id === "fish-search") updateFishSearch();
  if (event.target.id === "sauce-search") {
    sauceQuery = event.target.value;
    view.querySelector("#sauce-results").innerHTML = sauceCards();
  }
});
document.addEventListener("click", event => {
  const skip = event.target.closest(".skip");
  if (skip) {
    event.preventDefault();
    document.querySelector("#main").focus();
    return;
  }
  const link = event.target.closest("a[href^='#']");
  if (link?.dataset.recipePortion && !event.metaKey && !event.ctrlKey && !event.shiftKey) plannedPortion = {hash:link.hash,servings:Number(link.dataset.recipePortion)};
  if (link && recipeDialog.open && recipeDialog.contains(link) && !link.hash.startsWith("#recipe/")) recipeDialog.close();
  const button = event.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  if (d.watchCreator) {
    if (!navigator.onLine) {
      const caption = recipeDialog.querySelector(".creator-caption");
      if (!caption.querySelector("[role=status]")) {
        const status = document.createElement("strong");
        status.setAttribute("role","status");
        status.textContent = "Reconnect to watch. You can still use the ingredients and steps below.";
        caption.prepend(status);
      }
      return;
    }
    recipeDialog.querySelector(".creator-caption [role=status]")?.remove();
    const cover = button.closest(".recipe-cover");
    const player = document.createElement("iframe");
    player.title = displayedRecipe.name + " · Cooking demonstration";
    player.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.src = "https://www.youtube-nocookie.com/embed/" + d.watchCreator + "?playsinline=1&rel=0&autoplay=1";
    cover.classList.add("playing");
    cover.querySelector("img").remove();
    button.replaceWith(player);
    player.focus({preventScroll:true});
    return;
  }
  if (d.planDish) {
    if (planner && recipeDialog.open) {
      recipeDialog.close();
      planner.openSchedule(byId(allRecipes,d.planDish),recipePortions);
    } else {
      const r=byId(allRecipes,d.planDish);
      if (recipeDialog.open && !r.batchOnly && (r.web || recipePortions!==(r.servings??1))) plannedServings=recipePortions;
      location.hash = "plan/add/" + d.planDish;
    }
    return;
  }
  if (d.voice) return pronounce(button);
  if (d.triedRecipe) {
    const tried = triedIds();
    const wasTried = tried.delete(d.triedRecipe);
    if (!wasTried) tried.add(d.triedRecipe);
    if (write(triedRecipesKey,[...tried])) {
      refreshTried();
      notice(wasTried ? "Recipe marked to try" : "Recipe marked as tried");
    } else notice("Couldn’t save recipe status in this browser");
    return;
  }
  if (d.favoriteRecipe) {
    const favorites = favoriteIds();
    const saved = favorites.has(d.favoriteRecipe);
    if (saved) favorites.delete(d.favoriteRecipe); else favorites.add(d.favoriteRecipe);
    const status = recipeDialog.open ? recipeDialog.querySelector("[data-favorite-error]") : null;
    if (write(favoriteRecipesKey,[...favorites])) {
      if (status) status.hidden = true;
      else notice(saved ? "Removed from Favorites" : "Saved to Favorites");
      refreshFavorites();
    } else if (status) {
      status.textContent = "Couldn’t save Favorites in this browser.";
      status.hidden = false;
    } else notice("Couldn’t save Favorites in this browser");
    return;
  }
  if (button.hasAttribute("data-search")) openSearch();
  if (d.query) openSearch(d.query);
  if (button.hasAttribute("data-clear-pantry")) {
    const input = view.querySelector("#pantry-search");
    input.value = "";
    updatePantrySearch(input);
    input.focus();
  }
  if (d.region) {
    pantryRegion = d.region;
    const first = pantry.find(p => d.region === "All" || p.region === d.region);
    if (d.region !== "All" && byId(pantry,cuisine).region !== d.region) {
      cuisine = first.id;
      history.replaceState(null,"","#pantry/" + cuisine);
    }
    renderRoute(false,'[data-region="' + d.region + '"]');
  }
  if (d.sauceFilter || d.sauceCuisine) {
    if (d.sauceFilter) sauceFilter = d.sauceFilter;
    if (d.sauceCuisine) sauceCuisine = d.sauceCuisine;
    if (location.hash.includes("/")) history.replaceState(null,"","#sauces");
    renderRoute(false,d.sauceFilter ? '[data-sauce-filter="' + d.sauceFilter + '"]' : '[data-sauce-cuisine="' + d.sauceCuisine + '"]');
  }
  if (d.weekTab) {
    weekTab = d.weekTab;
    history.replaceState(null,"",d.weekTab === "week" ? "#lunches" : "#lunches/" + d.weekTab);
    renderRoute(false,'[data-week-tab="' + d.weekTab + '"]');
  }
  if (d.adjust) {
    stopReading();
    const step = Number(d.step);
    const selector = '[data-adjust="' + d.adjust + '"][data-step="' + d.step + '"]';
    const alternate = '[data-adjust="' + d.adjust + '"][data-step="' + -step + '"]';
    if (d.adjust === "sauce") { saucePortions = asCount(saucePortions + step); write("sauce-portions",saucePortions); }
    if (d.adjust === "week") { portions = asCount(portions + step,8); write("portions",portions); }
    if (d.adjust === "recipe") {
      recipePortions = Math.max(.5,Math.min(recipePortionLimit,recipePortions + step));
      const top = recipeDialog.scrollTop;
      recipeDialog.querySelector("[data-recipe-ingredients]").innerHTML = recipeIngredientSection(displayedRecipe);
      recipeDialog.scrollTop = top;
    } else renderRoute(false);
    const parent = d.adjust === "recipe" ? recipeDialog : view;
    const preferred = parent.querySelector(selector);
    (preferred?.disabled ? parent.querySelector(alternate) : preferred)?.focus({preventScroll:true});
  }
  if (button.hasAttribute("data-print")) window.print();
});

document.addEventListener("change", event => {
  const input = event.target;
  if (input.id === "fish-filter") updateFishSearch();
  if (input.hasAttribute("data-day")) {
    selected[input.dataset.day] = input.value;
    write("week",selected);
    renderRoute(false,"#day-" + input.dataset.day);
    notice(days[input.dataset.day] + " lunch updated");
  }
  if (input.hasAttribute("data-grocery")) {
    const key = input.closest("[data-grocery-key]").dataset.groceryKey;
    const values = new Set(read(key,[]));
    if (input.checked) values.add(input.dataset.grocery); else values.delete(input.dataset.grocery);
    write(key,[...values]);
  }
});
mountKitchenData({
  read, recipes:allRecipes, storedMeal, icon, copyText,
  onRestore() {
    selected = Object.assign({},read("week",{}));
    portions = asCount(read("portions",1),8);
    saucePortions = asCount(read("sauce-portions",2));
    renderRoute(false,"[data-kitchen-data]");
    notice("Kitchen data restored");
  }
});
// Existing installations may still launch from the previous manifest's #plan URL.
// Leave in-app links, browser bookmarks, history and explicit reloads intact.
if (location.hash==="#plan" && (navigator.standalone || matchMedia("(display-mode: standalone)").matches) &&
    performance.getEntriesByType("navigation")[0]?.type==="navigate") {
  history.replaceState(null,"","#today");
}
renderRoute(true);
