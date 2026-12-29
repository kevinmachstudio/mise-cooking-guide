import assert from "node:assert/strict";
import { cantonese, ingredientTerms, shoppingName } from "../dist/cantonese.js";
import { allRecipes, recipeIngredients } from "../dist/recipe-catalog.js";
import { recipeVersion } from "../dist/recipe-versions.js";
import { pantry, sauces } from "../dist/food.js";
import { groceryGuide } from "../dist/grocery-guide.js";
import { groceryTotals } from "../dist/weekly-groceries.js";
import { meats } from "../dist/cuts.js";
import { fish } from "../dist/fish.js";

const labels = new Set();
for (const recipe of allRecipes) {
  for (const version of ["original","restaurant","fitness"]) {
    const variant = recipeVersion(recipe, version, recipeIngredients(recipe));
    for (const [,,label] of recipeIngredients(variant)) labels.add(label);
  }
}
const recipeLabels = labels.size;
const index = new Map(allRecipes.map(recipe => [recipe.id, recipe]));
const cooks = allRecipes.map(({id}) => ({id, servings:1}));
for (const {name} of groceryTotals(cooks, index, recipeIngredients)) labels.add(name);
for (const {staples} of pantry) for (const [label] of staples) labels.add(label);
for (const {items} of sauces) for (const [label] of items) labels.add(label);
for (const {name} of [...groceryGuide, ...fish]) labels.add(name);
for (const {cuts} of meats) for (const [,name] of cuts) labels.add(name);

assert.deepEqual([...labels].filter(label => !cantonese(label)), []);
for (const label of labels) {
  const [name, jyutping] = cantonese(label);
  assert.match(name, /^\p{Script=Han}+$/u, label);
  assert.match(jyutping, /^[a-z]+[1-6]( [a-z]+[1-6])*$/, label);
  assert.equal([...name].length, jyutping.split(" ").length, label);
}
assert.equal(shoppingName("Bone-in, skin-on chicken thighs"), "Bone-in skin-on chicken thighs");
assert.deepEqual(cantonese("Dried shiitake mushrooms"), ["冬菇","dung1 gu1"]);
assert.deepEqual(cantonese("Dry mung bean glass noodles"), ["綠豆粉絲","luk6 dau6 fan2 si1"]);
assert.match(ingredientTerms("Light soy sauce"), /生抽 saang1 cau1 saang cau/);
console.log(`Checked ${allRecipes.length} recipes, ${recipeLabels} recipe labels and ${labels.size} total labels.`);
