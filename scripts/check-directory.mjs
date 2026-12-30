import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { localRecipes, allRecipes, recipeIngredients } from "../dist/recipe-catalog.js";
import { recipeIndex } from "../dist/recipe-index.js";
import { prepareRecipeSearch, publishers, searchRecipes, sourceNames, sourceLinks, directoryPhoto } from "../dist/recipe-directory.js";
import { cookingCard } from "../dist/publisher-view.js";
import { normalizeText } from "../dist/ingredient-match.js";
import { groceryTotals } from "../dist/weekly-groceries.js";

const roots = {
  woks:"https://thewoksoflife.com/",
  maangchi:"https://www.maangchi.com/recipe/",
  dooby:"https://doobydobap.com/recipe/",
  lau:"https://www.madewithlau.com/recipes/"
};
const recipes = new Map(allRecipes.map(r=>[r.id,r]));
const local = new Set(localRecipes.map(r=>r.id));
const ids = new Set();
const titles = new Set();
const urls = new Set();
const totals = Object.fromEntries(Object.keys(roots).map(k=>[k,0]));
const counts = Object.fromEntries(Object.keys(roots).map(k=>[k,0]));
const safeText = s=>{
  assert.ok(s?.trim());
  assert.doesNotMatch(s, /[<>"]/);
};
for (const r of allRecipes) {
  safeText(r.name);
  const key = normalizeText(r.name);
  assert.ok(!titles.has(key),"Duplicate title "+r.name);
  titles.add(key);
}
assert.equal(recipes.size,allRecipes.length);
assert.equal(recipes.size,local.size+recipeIndex.filter(row=>row.name).length);
for (const {id,name,sources} of recipeIndex) {
  assert.match(id,/^[a-z0-9-]+$/);
  assert.ok(!ids.has(id),"Duplicate ID "+id);
  ids.add(id);
  assert.equal(local.has(id), !name, "Invalid merge target "+id);
  const r = recipes.get(id);
  assert.ok(sources.length && r.sources===sources,id);
  if (name) {
    assert.ok(r.web && recipeIngredients(r).length, id);
    assert.match(directoryPhoto(r,true,""),/loading="lazy"/);
  }
  const html = sourceLinks(r, n=>n+" min", ()=>"") + (r.web ? cookingCard(r,r.servings,{duration:String,counter:()=>""}) : "");
  assert.doesNotMatch(html,/undefined|NaN/);
  for (const site of new Set(sources.map(s=>s.site))) counts[site]++;
  for (const s of sources) {
    const {site,url,title,image,alias,ingredients,minutes} = s;
    [url,title,image].forEach(safeText);
    if (alias) safeText(alias);
    ingredients?.forEach(safeText);
    if (minutes!==undefined) assert.ok(Number.isFinite(minutes) && minutes>0);
    assert.ok(Object.hasOwn(roots,site) && url.startsWith(roots[site]) && url!==roots[site],url);
    const img = new URL(image);
    assert.equal(img.protocol,"https:");
    assert.equal(img.origin,site==="lau" ? "https://cdn.sanity.io" : new URL(roots[site]).origin);
    const unique = new URL(url).pathname.replace(/\/$/,"");
    const key = site + unique;
    assert.ok(!urls.has(key),"Duplicate URL "+url);
    urls.add(key);
    totals[site]++;
    assert.ok(html.includes('href="'+url+'"') && html.includes(publishers[site]));
  }
}

prepareRecipeSearch(allRecipes,recipeIngredients,r=>r.origin);
const search = (...args)=>searchRecipes(allRecipes,...args);
for (const [site,total] of Object.entries(counts)) {
  assert.ok(total>0);
  assert.equal(search("",site).length,total);
}
assert.equal(search("","mise").length,local.size);
const lion = recipes.get("lions-head-meatballs");
assert.ok(lion.steps.length && lion.servings===4);
assert.equal(lion.sources[0].url,"https://thewoksoflife.com/lions-head-meatballs/");
for (const term of ["lion's head meatball","lion head meatballs","獅子頭","狮子头","shizitou","water chestnuts"]) {
  assert.equal(search(term,"woks","Pork")[0]?.id,lion.id,term);
}
assert.deepEqual(search("mapo tofu").map(r=>r.id),["sichuan-mapo-tofu"]);
assert.deepEqual(new Set(sourceNames(search("麻婆豆腐")[0])),new Set(Object.values(publishers)));
for (const [term,expected] of [
  ["비빔밥","maangchi-bibimbap"],["Maangchi kimchi jjigae","maangchi-kimchi-jjigae"],
  ["doobydobap gochujang pasta","dooby-gochujang-pasta-with-prawns"],
  ["made with lau chicken congee","lau-chicken-congee"],["char siu","woks-chinese-bbq-pork-cha-siu"],
  ["cha gio","vietnamese-egg-rolls"],["雞粥","lau-chicken-congee"],
  ["Lu Rou Fan","taiwanese-lu-rou-fan"]
]) assert.equal(search(term)[0]?.id,expected,term);
assert.ok(search("prawns heavy cream","dooby").some(r=>r.id==="dooby-gochujang-pasta-with-prawns"));
const cook = {id:lion.id,servings:4};
const web = {id:"maangchi-bibimbap",servings:2};
const groceries = groceryTotals([cook],recipes,recipeIngredients);
const together = groceryTotals([cook,web],recipes,recipeIngredients);
assert.ok(together.length>groceries.length);
assert.deepEqual(together.find(t=>t.name==="Cooked short-grain rice").units,[["tsp",120]]);
assert.deepEqual(together.find(t=>t.name==="Eggs").units,[["",3]]);
assert.deepEqual(groceries.find(t=>t.name==="Water chestnuts")?.units,[["g",100]]);
assert.ok(!groceries.some(t=>t.name==="Water"));
const app = readFileSync(new URL("../dist/app.js",import.meta.url),"utf8");
for (const match of app.matchAll(/"#recipe\/([\w-]+)"/g)) assert.ok(recipes.has(match[1]),match[1]);
console.log(totals);
console.log(`Checked ${urls.size} unique recipe links across ${recipeIndex.length} groups. ${allRecipes.length} dishes, ${local.size} built-in recipes and ${recipes.size-local.size} imported dishes.`);
