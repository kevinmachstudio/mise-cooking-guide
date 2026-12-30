import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { ingredientNames } from "../dist/ingredient-names.js";
import { translations, ingredientTerms, shoppingName, reading } from "../dist/cantonese.js";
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

const voices = new URL("../dist/assets/pronunciation/", import.meta.url);
const clips = JSON.parse(readFileSync(new URL("index.json", voices), "utf8"));
const expected = { yue: new Set(), cmn: new Set() };

for (const label of labels) {
  assert.ok(translations(label), "Missing translation for " + label);
  const html = reading(label);
  for (const code of Object.keys(expected)) {
    assert.equal(html.split(`data-voice="${code}"`).length, 2, label);
  }
}

for (const [label, [hk, jyutping, cn, pinyin]] of ingredientNames) {
  assert.match(hk, /^\p{Script=Han}+$/u, label);
  assert.match(jyutping, /^[a-z]+[1-6]( [a-z]+[1-6])*$/, label);
  assert.equal([...hk].length, jyutping.split(" ").length, label);
  assert.match(cn, /^\p{Script=Han}+$/u, label);
  assert.match(pinyin, /^\p{Script=Latin}+( \p{Script=Latin}+)*$/u, label);
  assert.match(pinyin.normalize("NFD"), /[\u0300\u0301\u0304\u030c]/u, label);
  assert.equal([...cn].length, pinyin.split(" ").length, label);
  expected.yue.add(jyutping);
  expected.cmn.add(pinyin);
}

const packs = new Map();
for (const [code, names] of Object.entries(expected)) {
  assert.deepEqual(new Set(Object.keys(clips[code])), names);
  for (const [name, [file, start, end]] of Object.entries(clips[code])) {
    if (!packs.has(file)) {
      const bytes = readFileSync(new URL(file, voices));
      assert.equal(createHash("sha256").update(bytes).digest("hex").slice(0, 16) + ".bin", file);
      packs.set(file, bytes);
    }
    const bytes = packs.get(file);
    assert.ok(0 <= start && start + 900 < end && end <= bytes.length, name);
    assert.equal(bytes.readUInt16BE(start) & 0xffe0, 0xffe0, name);
  }
}

assert.equal(shoppingName("Bone-in, skin-on chicken thighs"), "Bone-in skin-on chicken thighs");
assert.deepEqual(translations("Dried shiitake mushrooms"), ["冬菇","dung1 gu1","干香菇","gān xiāng gū"]);
assert.deepEqual(translations("Dry mung bean glass noodles"), ["綠豆粉絲","luk6 dau6 fan2 si1","绿豆粉丝","lǜ dòu fěn sī"]);
assert.deepEqual(translations("Butter"), ["牛油","ngau4 jau4","黄油","huáng yóu"]);
assert.match(ingredientTerms("Light soy sauce"), /生抽 saang1 cau1 saang cau/);
assert.match(ingredientTerms("Butter"), /黄油 huáng yóu/);
console.log(`Checked ${allRecipes.filter(r=>!r.web).length} measured recipes, ${recipeLabels} recipe labels and ${labels.size} total labels.`);
console.log(`Verified ${expected.yue.size} Cantonese and ${expected.cmn.size} Mandarin clips across ${packs.size} packs.`);
