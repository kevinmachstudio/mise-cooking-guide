import assert from "node:assert/strict";
import { buildHaul, haulText } from "../dist/haul.js";
import { weeklyTemplates, estimatedNutrition } from "../dist/meal-templates.js";
import { recipeIngredients, allRecipes } from "../dist/recipe-catalog.js";
import { grocerySignature, groceryTotals } from "../dist/weekly-groceries.js";
import { translations } from "../dist/cantonese.js";

const day = buildHaul(1);
const week = buildHaul(7);
assert.equal(Math.round(day.protein), 160);
assert.equal(Math.round(week.protein), 1120);
assert.deepEqual(day.meals.map(meal => Math.round(meal.protein)), [47,44,69]);
assert.equal(day.items.length, 23);
assert.deepEqual(day.water.units, [["tsp",4]]);
assert.deepEqual(week.water.units, [["tsp",28]]);

for (const haul of [day,week]) {
  for (const {recipe,cook,protein} of haul.meals) {
    assert.equal(cook.servings, haul.days);
    assert.equal(Math.round(protein), Math.round(estimatedNutrition(recipe)[0]));
  }
  for (const groups of [haul.aisles, haul.byMeal]) {
    const keys = groups.flat().flatMap(group => group.items.map(item => item.key));
    assert.deepEqual(keys.sort(), haul.items.map(item => item.key).sort());
  }
  for (const item of [...haul.items, haul.water]) {
    assert.ok(translations(item.name), item.name);
  }
}

for (const item of day.items) {
  const scaled = week.items.find(row => row.key === item.key);
  assert.deepEqual(scaled.units, item.units.map(([unit,n]) => [unit,7*n]), item.name);
}

const recipes = new Map(allRecipes.map(r => [r.id,r]));
const template = weeklyTemplates.find(t => t.id === "asian-haul");
assert.equal(template.week.length, 7);
const cooks = template.week.flatMap(menu => Object.values(menu));
assert.equal(cooks.length,21);
assert.deepEqual(groceryTotals(cooks,recipes,recipeIngredients), week.items);

const shrimp = week.items.find(item => item.name.startsWith("Shrimp"));
const checked = {[shrimp.key]:grocerySignature(shrimp)};
const format = (n,u) => n + " " + u;
assert.match(haulText(week,checked,format), /\[x\] Shrimp, peeled and deveined · 1540 g/);
assert.match(haulText(day,checked,format), /\[ \] Shrimp, peeled and deveined · 220 g/);
assert.match(haulText(week,checked,format,"byMeal"), /Cooked rice · 805 g/);
console.log("Checked daily and weekly protein estimates, all 23 purchases, tap water, both groupings and 21 planner meals.");
