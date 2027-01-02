import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { localRecipes, allRecipes, recipeIngredients } from "../dist/recipe-catalog.js";
import { recipeIndex } from "../dist/recipe-index.js";
import { prepareRecipeSearch, publishers, searchRecipes, sourceNames, sourceLinks, directoryPhoto, isCreatorVideo } from "../dist/recipe-directory.js";
import { cookingCard } from "../dist/publisher-view.js";
import { matchInventory, normalizeText } from "../dist/ingredient-match.js";
import { groceryTotals } from "../dist/weekly-groceries.js";

const roots = {
  woks:"https://thewoksoflife.com/",
  maangchi:"https://www.maangchi.com/recipe/",
  dooby:"https://doobydobap.com/recipe/",
  lau:"https://www.madewithlau.com/recipes/",
  joc:"https://www.justonecookbook.com/",
  w2:"https://www.youtube.com/watch?v=",
  ding:"https://www.youtube.com/watch?v="
};
const recipes = new Map(allRecipes.map(r=>[r.id,r]));
const local = new Set(localRecipes.map(r=>r.id));
const ids = new Set();
const titles = new Set();
const urls = new Set();
const sharedEpisodes = new Map([
  ["5OIR0AGIHD4",["ding-fish-maw-cotton-chicken","ding-golden-egg-fish-maw"]],
  ["nB1IvTkpYho",["ding-sweet-vinegar-chicken","sweet-and-sour-ribs"]]
]);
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
    if (s.note) safeText(s.note);
    if (s.shopping) safeText(s.shopping);
    if (s.reference) assert.equal(s.reference,"https://www.aveceric.com/all-recipes/anthony-bourdains-seafood-stew");
    ingredients?.forEach(safeText);
    if (minutes!==undefined) assert.ok(Number.isFinite(minutes) && minutes>0);
    assert.ok(Object.hasOwn(roots,site) && url.startsWith(roots[site]) && url!==roots[site],url);
    const img = new URL(image);
    assert.equal(img.protocol,"https:");
    if (isCreatorVideo(s)) {
      const video=new URL(url).searchParams.get("v");
      assert.match(video,/^[A-Za-z0-9_-]{11}$/);
      assert.equal(url,roots[site]+video);
      assert.equal(image,"https://i.ytimg.com/vi/"+video+"/hqdefault.jpg");
      if (s.sharedEpisode) {
        const ids=sharedEpisodes.get(video);
        assert.ok(ids?.includes(id));
        ids.splice(ids.indexOf(id),1);
      } else assert.ok(!sharedEpisodes.has(video) && !urls.has(url),url);
      urls.add(url);
    } else {
      assert.equal(img.origin,site==="lau" ? "https://cdn.sanity.io" : new URL(roots[site]).origin);
      const key=site + new URL(url).pathname.replace(/\/$/,"");
      assert.ok(!urls.has(key),"Duplicate URL "+url);
      urls.add(key);
    }
    totals[site]++;
    assert.ok(html.includes('href="'+url+'"') && html.includes(publishers[site]));
  }
}

for (const rows of sharedEpisodes.values()) assert.equal(rows.length,0);
prepareRecipeSearch(allRecipes,recipeIngredients,r=>r.origin);
const search = (...args)=>searchRecipes(allRecipes,...args);
for (const [site,total] of Object.entries(counts)) {
  assert.ok(total>0);
  assert.equal(search("",site).length,total);
}
assert.equal(search("","mise").length,local.size);
const tuna = recipes.get("gochugaru-tuna");
const potatoes = recipes.get("parmesan-roasted-potatoes");
assert.equal(search("canned tuna","mise","Sides & snacks")[0],tuna);
assert.equal(search("The insane way to eat canned tuna")[0],tuna);
assert.equal(search("parmesan roasted potatoes")[0],potatoes);
assert.equal(recipes.get(potatoes.variation).variation,potatoes.id);
for (const [recipe, pantry] of [
  [tuna,"canned tuna, garlic, green onions, sesame seeds, sesame oil, soy sauce, gochugaru"],
  [potatoes,"potatoes, olive oil, salt, pepper, oregano, garlic powder, parmesan"]
]) {
  assert.equal(matchInventory(pantry,[recipe],recipeIngredients,false)[0]?.score,100);
}
const snack = groceryTotals([{id:tuna.id,servings:2},{id:potatoes.id,servings:2}],recipes,recipeIngredients);
assert.deepEqual(snack.find(i=>i.name.startsWith("Albacore tuna")).units,[["can",2]]);
assert.deepEqual(snack.find(i=>i.name==="Grated Parmesan").units,[["g",20]]);
const lion = recipes.get("lions-head-meatballs");
assert.ok(lion.steps.length && lion.servings===4);
assert.equal(lion.sources[0].url,"https://thewoksoflife.com/lions-head-meatballs/");
for (const term of ["lion's head meatball","lion head meatballs","獅子頭","狮子头","shizitou","water chestnuts"]) {
  assert.equal(search(term,"woks","Pork")[0]?.id,lion.id,term);
}
assert.deepEqual(search("mapo tofu").slice(0,3).map(r=>r.id),["sichuan-mapo-tofu","joc-mapo-tofu","w2-shiitake-mapo-tofu"]);
assert.ok(counts.joc>=1026);
const custard=recipes.get("joc-chawanmushi");
assert.equal(search("茶碗蒸し","joc")[0],custard);
assert.equal(search("chawanmushi","joc","Eggs & breakfast")[0],custard);
assert.equal(search("tableware","joc").length,22);
assert.equal(search("oyakodon","joc")[0]?.id,"woks-oyakodon");
assert.equal(custard.servings,4);
assert.equal(custard.items.length,11);
assert.deepEqual(recipes.get("joc-shoyu-ramen").sources.map(s=>s.url),[roots.joc+"shoyu-ramen/",roots.joc+"shoyu-ramen-jp/"]);
for (const [q,site] of [["Evan Yu","w2"],["W2Kitchen","w2"],["李家鼎","ding"],["鼎爺","ding"]]) {
  const ids=rows=>new Set(rows.map(r=>r.id));
  assert.deepEqual(ids(search(q)),ids(search("",site)),q);
}
const pasta=recipes.get("w2-sichuan-bolognese"),rice=recipes.get("ding-salted-egg-claypot-rice");
assert.equal(search("Sichuan Bolognese","w2")[0],pasta);
assert.equal(search("鹹蛋膶腸肉餅煲仔飯","ding")[0],rice);
assert.equal(search("豉油王炒麵","ding")[0].id,"woks-cantonese-soy-sauce-pan-fried-noodles");
assert.equal(pasta.sources[0].url,roots.w2+"cs9P0icFvQE");
assert.equal(rice.sources[0].url,roots.ding+"3qC-6eSMxhs");
const dinner=groceryTotals([{id:pasta.id,servings:3},{id:rice.id,servings:1}],recipes,recipeIngredients);
assert.deepEqual(dinner.find(i=>i.name==="Ground beef").units,[["g",400]]);
assert.deepEqual(dinner.find(i=>i.name==="Ground pork").units,[["g",90]]);
assert.deepEqual(dinner.find(i=>i.name==="Dried spaghetti").units,[["g",300,320]]);
assert.ok(dinner.some(i=>i.name==="Chinese liver sausage"));
assert.ok(!dinner.some(i=>/chili oil|reserved|rendered/i.test(i.name)));
assert.deepEqual(new Set(sourceNames(search("麻婆豆腐")[0])),new Set(["woks","dooby","lau","maangchi"].map(k=>publishers[k])));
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
