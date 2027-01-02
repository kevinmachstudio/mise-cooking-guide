import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allRecipes, recipeIngredients } from "../dist/recipe-catalog.js";
import { parseIngredient, servingCount } from "../dist/publisher-food.js";
import { pantryCards } from "../dist/publisher-pantry.js";
import { methodFile } from "../dist/publisher-view.js";
import { groceryTotals, groceryQuantity, grocerySignature, groceryText } from "../dist/weekly-groceries.js";
import { recipeIndex } from "../dist/recipe-index.js";
import { readCard } from "../netlify/lib/card.mjs";
import reader from "../netlify/functions/recipe-reader.mjs";

const parse = s => parseIngredient(s).slice(0,4);
assert.deepEqual(parse("1 1/2 cups jasmine rice"),[1.5,"cup","Jasmine rice",null]);
assert.deepEqual(parse("½ pound pork shoulder (or pork belly)"),[0.5,"lb","Pork shoulder",null]);
assert.deepEqual(parse("1 teaspoon plus ½ teaspoon soy sauce"),[1.5,"tsp","Soy sauce",null]);
assert.deepEqual(parse("2 to 3 cloves garlic, minced"),[2,"clove","Garlic",3]);
assert.deepEqual(parse("1½ cups to 2 cups cooked rice"),[1.5,"cup","Cooked rice",2]);
assert.deepEqual(parse("Salt to taste"),[null,"","Salt",null]);
assert.deepEqual(parse("12 ounces peeled, deveined shrimp"),[12,"oz","Shrimp",null]);
assert.deepEqual(parse("12 oz skin-on, bone-in chicken breast"),[12,"oz","Skin-on bone-in chicken breast",null]);
assert.deepEqual(parse("3 15 oz. cans of tomatoes"),[3,"","15 oz. cans of tomatoes",null]);
assert.equal(servingCount("Serves 2 to 4"),2);
assert.equal(servingCount("12 dumplings"),null);
assert.equal(servingCount("Yield unknown"),null);

const index = new Map(allRecipes.map(r=>[r.id,r]));
const imported = allRecipes.filter(r=>r.web);
const notes = new Map();
for (let i=0;i<32;i++) {
  const path="cook/"+i+".json";
  const data=JSON.parse(readFileSync(new URL("../dist/"+path,import.meta.url),"utf8"));
  for(const [id,steps] of Object.entries(data)) {
    assert.equal(methodFile(id),path);
    assert.ok(!notes.has(id));
    assert.ok(steps.length>0 && steps.every(([title,lines])=>typeof title==="string" &&
      lines.length>0 && lines.every(line=>typeof line==="string" && line.trim().length)),id);
    notes.set(id,steps);
  }
}
assert.equal(imported.length,recipeIndex.filter(r=>r.name).length);
assert.equal(imported.length,Object.keys(pantryCards).length);
assert.equal(notes.size,imported.length);
let lines=0, batches=0, directions=0;
const fmt=(n,u)=>n+" "+u;
for(const r of imported) {
  const id=r.id;
  assert.ok(pantryCards[id] && notes.has(id) && r.items.length>0,id);
  assert.equal(r.groups.flatMap(g=>g[1]).length,r.items.length,id);
  assert.ok(r.servings>0 && Number.isFinite(r.servings),id);
  if (r.batchOnly) batches++;
  lines+=r.items.length;
  directions+=notes.get(id).flatMap(v=>v[1]).length;
  for (const [amount,unit,label,high] of r.items) {
    assert.ok(amount===null || amount>0 && Number.isFinite(amount),id);
    assert.ok(high===null || high>=amount && Number.isFinite(high),id);
    assert.ok(label.trim() && !/[<>"]/.test(label+unit),id+" "+label);
  }
  const items = groceryTotals([{id,servings:2}],index,recipeIngredients);
  assert.ok(items.length,id);
  const list=groceryText(items,{},fmt,"aisle");
  assert.ok(!/\b(?:NaN|undefined|Infinity)\b|<script/i.test(list),id);
  for (const item of items) {
    assert.ok(item.key && groceryQuantity(item,fmt) && grocerySignature(item),id);
  }
}
const groceries=(id,n)=>groceryTotals([{id,servings:n}],index,recipeIngredients);
assert.deepEqual(groceries("woks-oyakodon",3).find(t=>t.name==="Eggs").units,[["",2]]);
assert.deepEqual(groceries("dooby-gochujang-pasta-with-prawns",1).find(t=>t.name==="Heavy cream").units,[["tsp",24]]);
assert.deepEqual(groceries("lau-chicken-congee",2).find(t=>t.name==="Chicken").units,[["oz",6]]);
assert.deepEqual(groceries("maangchi-kimchi-jjigae",2).find(t=>t.name==="Kimchi").units,[["lb",1]]);
assert.equal(index.get("maangchi-bibimbap").items.length,20);
const custard=groceries("joc-chawanmushi",2);
assert.deepEqual(custard.find(t=>t.name==="Eggs").units,[["",1.5]]);
assert.deepEqual(custard.find(t=>t.name==="Dashi").units,[["mL",187.5]]);
// A single plan must not buy all the alternative batch sizes on the source page.
assert.equal(index.get("joc-instant-pot-rice").groups.length,1);
assert.equal(index.get("joc-how-to-make-sushi-rice").groups.length,2);
const sushiRice=groceries("joc-how-to-make-sushi-rice",2);
assert.deepEqual(sushiRice.find(t=>t.name==="Sugar").units,[["tsp",3]]);
assert.deepEqual(sushiRice.find(t=>t.name==="Uncooked Japanese short-grain white rice").units,[["tsp",36]]);
assert.ok(!sushiRice.some(t=>/water/i.test(t.name)));
const batch = imported.find(r=>r.batchOnly);
assert.deepEqual(groceries(batch.id,1),groceries(batch.id,2));
const fixture='<div class="recipe-card-ingredients"><h2>Ingredients</h2><ul><li>1 cup rice</li><li>2 eggs</li></ul></div><div class="recipe-card-directions"><ol><li>Cook rice.</li><li>Cook and add eggs.</li></ol></div>';
assert.equal(readCard(fixture,"maangchi").ingredients[0][1].length,2);
const japanese=readCard(`<div class="wprm-recipe"><span class="wprm-recipe-servings">4</span>
  <span class="wprm-recipe-servings-unit">servings</span>
  <ul class="wprm-recipe-ingredients wprm-recipe-ingredient-group"><li class="wprm-recipe-ingredient">3 eggs</li></ul>
  <div class="wprm-recipe-instruction-group"><div class="wprm-recipe-instruction-text">Beat eggs.</div></div>
  </div>`,"joc");
assert.equal(japanese.yield,"4 servings");
assert.deepEqual(japanese.ingredients[0][1],["3 eggs"]);
assert.deepEqual(japanese.method[0][1],["Beat eggs."]);
const req=id=>new Request("https://example.org/?id="+id,{headers:{"X-Mise-Reader":"1"}});
assert.equal((await reader(req("https://example.com/"))).status,404);
assert.equal((await reader(req("maangchi-bibimbap&version=85"))).status,404);
console.log(`${imported.length} in-app publisher dishes, ${lines} ingredient lines, ${directions} cooking steps. ${batches} recipes use one batch per cook.`);
