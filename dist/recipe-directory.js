import { pantryCards } from "./publisher-pantry.js";
import { buildFood } from "./publisher-food.js";
import { recipeIndex } from "./recipe-index.js";
import { ingredientTerms } from "./cantonese.js";
import { normalizeText } from "./ingredient-match.js";

export const publishers = {
  woks:"The Woks of Life", dooby:"Doobydobap", lau:"Made With Lau", maangchi:"Maangchi",
  w2:"W2 Kitchen", ding:"Chef Lee · 鼎爺", joc:"Just One Cookbook"
};
const creatorTerms = {
  w2:"W2Kitchen Evan Yu W2 Kitchn",
  ding:"Chef Lee Ka-ting Lee Ka Ting Steve Lee 李家鼎 鼎爺食譜 TVB 健康 生活 360"
};
export const isCreatorVideo = source => Object.hasOwn(creatorTerms,source.site);

const dishTypes = [
  ["Noodles", /\b(noodles?|lo mein|chow (?:fun|mein)|ramen|udon|soba|pho|pasta|spaghetti|japchae|kalguksu|guksu|vermicelli|jajangmyeon|jjajangmyeon)\b/],
  ["Rice", /\b(rice|bibimbap|congee|gimbap|kimbap|porridge|juk|sushi|donburi|risotto)\b/],
  ["Soups & stews", /\b(soups?|stews?|broth|stock|jjigae|hot pot|chowder|tang|jigae|galbitang|pho|ramen)\b/],
  ["Dumplings & dim sum", /\b(dim sum|dumplings?|bao|wontons?|mandu|gyoza|siu mai|potstickers?|har gow|shumai|cheung fun)\b/],
  ["Chicken", /\b(chicken|poultry|dak|wings|drumsticks?)\b/],
  ["Beef", /\b(beef|steaks?|brisket|bulgogi|galbi|oxtail|ribeye)\b/],
  ["Pork", /\b(pork|char siu|bacon|spareribs|ham|prosciutto|pancetta)\b/],
  ["Fish & seafood", /\b(seafood|fish|shrimp|prawns?|clams?|oysters?|salmon|cod|lobster|squid|octopus|anchovies|crab|tuna|scallops?|mussels?|mackerel|sashimi)\b/],
  ["Tofu & vegetables", /\b(tofu|bean curd|vegetables?|eggplant|bok choy|cabbage|broccoli|spinach|cucumber|sundubu|soondubu|mushrooms?|greens|squash|daikon)\b/],
  ["Eggs & breakfast", /\b(eggs?|breakfast|brunch|omelet|omelette|pancakes?|french toast)\b/],
  ["Sides & snacks", /\b(banchan|side dishes|side dish|snacks?|appetizers?|salads?|pickles|kimchi|mitbanchan)\b/],
  ["Sweets & baking", /\b(desserts?|cookies?|cake|bakery|baking|bread|ice cream|pastry|pastries|scones?|pies?|tarts?|pudding|muffins?|buns?)\b/],
  ["Sauces & drinks", /\b(condiments|drinks?|tea|beverages?|smoothies?|cocktails?|lemonade|coffee|marinade|dressing)\b|sauce$/]
];
export const dishFilters = dishTypes.map(([label])=>label);
export const sourceNames = r => [...new Set(r.sources?.map(s=>publishers[s.site]))];
export function combineRecipes(local) {
  const byId = new Map(local.map(r=>[r.id,r]));
  for (const row of recipeIndex) {
    const {id, name, sources} = row;
    if (byId.has(id)) {
      byId.get(id).sources = sources;
      continue;
    }
    const first = sources[0];
    const cuisine = first.cuisine ?? (first.site === "lau" ? "Cantonese" :
      first.site === "maangchi" && !first.tags?.includes("not-korean") ? "Korean" : "");
    const alias = first.alias ?? "";
    const food = buildFood(pantryCards[id]);
    const desc = alias || (normalizeText(name) !== normalizeText(first.title) ? first.title : "");
    byId.set(id,{id,name,sources,web:true,desc,cuisine,origin:publishers[first.site],
      time:first.minutes,...food,dimSum:sources.some(s=>s.tags?.includes("dim-sum"))});
  }
  return [...byId.values()];
}

const searchData = new WeakMap();
const nicknames = {
  "gochugaru-tuna":["The insane way to eat canned tuna","Gochugaru tuna snack","Korean tuna snack"],
  "roast-potatoes":["Crispy roasted potatoes","Roast potato side dish"],
  "parmesan-roasted-potatoes":["Parmesan roast potatoes","Garlic and oregano potato side dish"],
  "classic-beef-pho":["Pho","Phở bò","classic beef pho"],
  "lau-chicken-congee":["雞粥","鸡粥"],
  "lions-head-meatballs":["Lion head meatballs","獅子頭","狮子头","shizi tou","si zi tau"]
};
export function prepareRecipeSearch(recipes, recipeIngredients, context) {
  for (const r of recipes) {
    if (searchData.has(r)) continue;
    const sources = r.sources ?? [];
    const titles = [r.name,r.name.split(" · ")[0],...(nicknames[r.id] ?? []),...sources.flatMap(s=>[s.title,s.alias,s.url.split("/").filter(Boolean).pop()])];
    const tags = sources.flatMap(s=>s.tags ?? []);
    const names = sourceNames(r);
    const extra = sources.flatMap(s=>s.ingredients ?? []);
    const ingredients = recipeIngredients(r).map(([,,label])=>ingredientTerms(label));
    const topic = normalizeText([...titles,tags.join(" "),r.animal,r.dimSum ? "dim sum yum cha" : "",r.collection].join(" "));
    const types = dishTypes.filter(([,test])=>test.test(topic)).map(([type])=>type);
    const aliases = [...new Set(titles.filter(Boolean).map(normalizeText))];
    const compact = aliases.map(title=>title.replaceAll(" ",""));
    const terms = normalizeText([topic,context(r),r.cuisine,r.origin,r.desc,r.inspiration,
      r.collection === "fusion" ? "Asian fusion" : "",r.web ? "" : "Mise",
      ...sources.flatMap(s=>[s.site,creatorTerms[s.site]]),...names,...names.map(n=>n.replaceAll(" ","")),
      ...ingredients,...extra].join(" "));
    searchData.set(r,{terms,types,title:aliases[0],aliases,compact});
  }
}
export const recipeSearchData = r => searchData.get(r);
// Prefer the dish name over matches in tags or ingredient previews. Accept
// joined spellings such as charsiu. Short words like "lu" should start a word.
export function matchRecipe(data, query, words) {
  if (!query) return 1;
  const {title,aliases,terms,compact} = data;
  if (title === query) return 10;
  if (aliases.includes(query) || compact.includes(query)) return 9;
  if (title.startsWith(query)) return 8;
  if (title.includes(query)) return 7;
  if (aliases.some(a=>a.startsWith(query)) || compact.some(a=>a.startsWith(query))) return 6;
  if (aliases.some(a=>a.includes(query))) return 5;
  const matches = words.every(w=>{
    if (/^[a-z0-9]{1,3}$/.test(w)) return words.length > 1 ? (" "+terms+" ").includes(" "+w+" ") : terms.startsWith(w) || terms.includes(" "+w);
    return terms.includes(w) || compact.some(a=>a.includes(w));
  });
  if (!matches) return 0;
  const keywords = words.filter(w=>title.includes(w)).length;
  return 1 + 3 * keywords / words.length;
}

export function searchRecipes(recipes, input, site = "", type = "") {
  const query = normalizeText(input);
  const words = query.split(" ").filter(Boolean);
  const hits = [];
  for (const r of recipes) {
    const data = searchData.get(r);
    if (site && (site === "mise" ? r.web : !r.sources?.some(s=>s.site===site))) continue;
    if (type && !data.types.includes(type)) continue;
    const rank = matchRecipe(data, query, words);
    if (rank) hits.push({r,rank});
  }
  return hits.sort((a,b)=>b.rank-a.rank).map(hit=>hit.r);
}

// The first source is the cooking edition. Keep alternate publishers separate.
export function sourceLinks(r, duration, icon, preferred) {
  if (!r.sources?.length) return "";
  const editions = r.web ? r.sources.slice(1) : r.sources;
  if (!editions.length) return "";
  const sources = preferred ? [...editions].sort((a,b)=>Number(b.site===preferred)-Number(a.site===preferred)) : editions;
  const links = sources.map(s=>{
    return '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer"><span><strong>' +
      publishers[s.site] + '</strong> ' + (s.minutes ? duration(s.minutes) : "") +
      '<small>' + s.title + (s.alias && s.alias.length < 50 && !s.title.includes(s.alias) ? " · " + s.alias : "") +
      '</small></span>' + icon("arrow-up",18) + '</a></li>';
  }).join("");
  return '<section class="source-links"><h3>' + (r.web ? 'Other versions' : sources.length === 1 ? 'Source recipe' : 'Publisher versions') +
    '</h3><ul>' + links + '</ul></section>';
}

export function directoryPhoto(r, lazy, alt) {
  const source = r.sources.find(s=>s.site !== "maangchi") ?? r.sources[0];
  return '<img data-source-photo src="' + source.image.replaceAll("&","&amp;") + '" referrerpolicy="no-referrer" alt="' +
    alt + '" decoding="async"' + (lazy ? ' loading="lazy"' : '') + '>';
}
