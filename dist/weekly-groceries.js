import { reading, shoppingName } from "./cantonese.js";
import { normalizeText } from "./ingredient-match.js";
import { cuisineForGroceries, groceryStores } from "./grocery-guide.js";

const aliases = [
  ["Chicken thighs, boneless and skinless", /^(?:raw )?boneless skinless chicken thighs$|^chicken thighs$/],
  ["Chicken breast, boneless and skinless", /^(?:raw )?boneless skinless chicken breast$|^chicken breasts?$/],
  ["Salmon fillets", /^(?:raw )?salmon fillets?$/],
  ["Shrimp, peeled and deveined", /^(?:(?:small|raw) )*shrimp$/],
  ["Scallions", /^(?:scallions?|spring onions?|green onions?)$/],
  ["Garlic", /^(?:(?:minced|grated|chopped) )?garlic$/],
  ["Fresh ginger", /^(?:(?:fresh|minced|grated) )*ginger$/],
  ["Eggs", /^(?:large )?eggs?(?: without shells)?$/],
  ["Carrots", /^carrots?$/],
  ["Cucumber", /^cucumbers?$/],
  ["Neutral oil", /^neutral (?:cooking )?oil$/],
  ["Toasted sesame oil", /^toasted sesame oil$/],
  ["Cooked rice", /^(?:chilled )?cooked rice$/],
  ["Plain nonfat Greek yogurt", /^plain nonfat greek yogurt$/]
];

const aisleRules = [
  ["Meat, seafood & eggs", /^(?:raw |cooked |skinless |boneless |lean |bone in |ground |large )*(?:chicken thighs?|chicken breast|chicken cutlets?|ground chicken|turkey breast|turkey|pork|beef|steak|flank steak|sirloin|filet mignon|oxtail|salmon|shrimp|crab|lobster|black cod|cod|sea bass|lamb|duck|pancetta|guanciale|italian (?:pork|turkey) sausage|eggs?|liquid egg whites)\b/],
  ["Produce & frozen vegetables", /\b(?:broccoli|carrots?|scallions?|onions?|shallots?|ginger|garlic|lemongrass|cabbage|spinach|kale|watercress|lettuce|cucumbers?|zucchini|peppers?|jalapeno|chile|chiles|cilantro|mint|basil|daikon|shiitake|eggplant|potatoes|squash|avocado|edamame|peas|green beans|corn kernels|sprouts|berries|lime|lemon|orange|pear|leeks|mushrooms|thyme|parsley|celery|ripe tomatoes)\b/],
  ["Dairy & tofu", /\b(?:yogurt|milk|butter|mozzarella|tofu|whey|parmesan|pecorino|ricotta|heavy cream)\b/],
  ["Grains, noodles & beans", /\b(?:rice|noodles|quinoa|oats|tortillas|black beans|cannellini beans|cranberry beans|lentils|wonton wrappers|gyoza wrappers|tagliatelle|rigatoni|polenta|bread)\b/]
];
const pantryWords = /\b(?:sauce|stock|broth|flakes|seeds|ground black pepper|ground white pepper|dried chile|juice|zest|oil|vinegar|starch|flour|paste|wine|sesame|salt|sugar|syrup|dried shrimp|dried mushrooms|coconut milk|fermented black beans|kombu)\b/;

function groceryName(label, includeWater) {
  const name = shoppingName(label);
  const plain = normalizeText(name);
  if (/^(?:(?:cold|warm|hot|lukewarm|boiling|just boiled|icy cold|ice|hot boiling|tepid|filtered|pasta|pot boiling|basin|bean soaked) )?water$/.test(plain)) return includeWater ? "Water" : null;
  return aliases.find(([,pattern])=>pattern.test(plain))?.[0] ?? name;
}

function groceryUnit(amount, unit) {
  const scales = {kg:[1000,"g"],L:[1000,"mL"],tbsp:[3,"tsp"],cup:[48,"tsp"],cups:[48,"tsp"],cloves:[1,"clove"],stalks:[1,"stalk"]};
  const [factor,key] = scales[unit] ?? [1,unit];
  return [amount * factor,key];
}

export function groceryTotals(cooks, recipes, recipeIngredients, {includeWater = false} = {}) {
  const items = new Map();
  for (const cook of cooks) {
    const recipe = recipes.get(cook.id);
    if (!recipe) continue;
    const portions = recipe.batchOnly ? 1 : cook.servings / (recipe.servings ?? 1);
    const cuisine = cuisineForGroceries(recipe.cuisine || recipe.origin || "Other");
    for (const [amount,unit,label,max,optional] of recipeIngredients(recipe)) {
      const base = groceryName(label, includeWater);
      const name = base && optional === true ? base + " (optional)" : base;
      if (!name) continue;
      const key = normalizeText(name);
      if (!key) continue;
      const [quantity,unitKey] = groceryUnit(amount * portions,unit);
      const aisle = (!pantryWords.test(key) && aisleRules.find(([,regex])=>regex.test(key))?.[0]) || "Pantry & seasonings";
      if (!items.has(key)) items.set(key,{key,name,aisle,units:new Map(),cuisines:new Set()});
      const item = items.get(key);
      item.cuisines.add(cuisine);
      if (amount == null) {
        item.asNeeded = true;
        continue;
      }
      item.units.set(unitKey,(item.units.get(unitKey) ?? 0) + quantity);
      if (typeof max === "number" && max > amount) {
        const [delta] = groceryUnit((max - amount) * portions,unit);
        item.extra ??= new Map();
        item.extra.set(unitKey,(item.extra.get(unitKey) ?? 0)+delta);
      }
    }
  }
  return [...items.values()].sort((a,b)=>a.name.localeCompare(b.name)).map(item=>({
    ...item, cuisines:[...item.cuisines].sort(), units:[...item.units].sort(([a],[b])=>a.localeCompare(b)).map(([unit,n])=>{
      const range = item.extra?.get(unit);
      const round = value => Math.round(value*100)/100 || value;
      return range ? [unit,round(n),round(n+range)] : [unit,round(n)];
    })
  }));
}

export function grocerySignature(item) {
  return JSON.stringify(item.units) + (item.asNeeded ? "+as-needed" : "");
}

export function groceryQuantity(item, measure) {
  const qty = (amount,unit) => {
    if (amount>0 && amount<.01) return "under 0.01 " + unit;
    if (unit==="tsp" && amount>=24) {
      const cups=Math.floor(amount/12)/4;
      const remainder=Math.round((amount-cups*48)*100)/100;
      return measure(cups,"cup") + (remainder ? " + "+measure(remainder,"tsp") : "");
    }
    return measure(amount,unit);
  };
  const labels = item.units.map(([unit,n,max]) => max ? qty(n,unit) + " to " + qty(max,unit) : qty(n,unit));
  if (item.asNeeded) labels.push(labels.length ? "as needed" : "As needed");
  return labels.join(" + ");
}
const shared = "Shared across cuisines";
function groceryGroups(items, grouping) {
  if (grouping === "cuisine") {
    const groups = new Map();
    for (const item of items) {
      const cuisine = item.cuisines.length > 1 ? shared : item.cuisines[0];
      if (!groups.has(cuisine)) groups.set(cuisine,[]);
      groups.get(cuisine).push(item);
    }
    return [...groups].sort(([a],[b])=>a === shared ? -1 : b === shared ? 1 : a.localeCompare(b));
  }
  return [...aisleRules.map(([name]) => name),"Pantry & seasonings"]
    .map(aisle => [aisle,items.filter(item => item.aisle === aisle)]).filter(([,list]) => list.length);
}

export function groceryText(items, checked, measure, grouping) {
  return groceryGroups(items,grouping).map(([group,list]) => [
    group,...list.map(item => (checked[item.key] === grocerySignature(item) ? "[x] " : "[ ] ") + item.name + " · " + groceryQuantity(item,measure))
  ].join("\n")).join("\n\n");
}

export function groceryChanges(before, after) {
  const prior = new Map(before.map(item => [item.key,item]));
  const next = new Map(after.map(item => [item.key,item]));
  return [...new Set([...prior.keys(),...next.keys()])].map(key => [prior.get(key),next.get(key)])
    .filter(([a,b]) => !a || !b || grocerySignature(a) !== grocerySignature(b))
    .sort(([a,b],[c,d]) => (b ?? a).name.localeCompare((d ?? c).name));
}

export function renderWeeklyGroceries(items, checked, measure, grouping) {
  const completed = items.filter(item=>checked[item.key] === grocerySignature(item)).length;
  return items.length ? '<p data-weekly-progress aria-live="polite">' + completed + ' of ' + items.length + ' ingredients checked</p><div class="grocery-grid">' +
    groceryGroups(items,grouping).map(([group,list]) =>
      '<section class="grocery-group"><h3>' + group + '</h3>' + list.map(item=>
        '<div class="grocery-line"><label class="grocery-item"><input type="checkbox" data-weekly-item="' + item.key + '"' + (checked[item.key] === grocerySignature(item) ? ' checked' : '') + '><span>' + item.name + '</span><strong>' +
        groceryQuantity(item,measure) + '</strong><small>' + groceryStores(item).slice(0,2).join(" · ") + '</small>' +
        (group === shared ? '<small>' + item.cuisines.join(" · ") + '</small>' : '') + '</label>' + reading(item.name) + '</div>'
      ).join("") + '</section>'
    ).join("") + '</div>' : '<p class="matcher-empty">Add a meal to this week to build your grocery list.</p>';
}
