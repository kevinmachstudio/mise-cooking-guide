import { reading } from "./cantonese.js";
import { allRecipes, recipeIngredients } from "./recipe-catalog.js";
import { asianHaulDay, estimatedVersionNutrition } from "./meal-templates.js";
import { groceryTotals, groceryQuantity, grocerySignature } from "./weekly-groceries.js";

const recipes = new Map(allRecipes.map(recipe => [recipe.id, recipe]));
const total = (cooks) => groceryTotals(cooks, recipes, recipeIngredients, {includeWater:true});
const mealNames = {breakfast:"Breakfast", lunch:"Lunch", dinner:"Dinner"};

function aisle(item) {
  if (item.key === "shelled edamame" || item.aisle === "Dairy & tofu" || item.aisle === "Meat, seafood & eggs") return "Protein & dairy";
  if (item.aisle === "Grains, noodles & beans") return "Grains & noodles";
  if (item.aisle === "Produce & frozen vegetables" || item.key === "lime juice") return "Produce";
  return "Pantry";
}

export function buildHaul(days) {
  const meals = Object.entries(asianHaulDay()).map(([slot, {id, servings}]) => {
    const recipe = recipes.get(id);
    // Add protein before rounding the displayed servings, especially for seven days.
    const [protein] = estimatedVersionNutrition(recipeIngredients(recipe), recipe.servings ?? 1);
    const cook = {id, servings:servings * days};
    return {name:mealNames[slot], recipe, cook, protein:protein * servings, items:total([cook])};
  });
  const daily = meals.reduce((sum, meal) => sum + meal.protein, 0);
  const ingredients = total(meals.map(meal => meal.cook));
  // Tap water is needed in the recipe but never goes on the shopping checklist.
  const water = ingredients.find(item => item.key === "water");
  const items = ingredients.filter(item => item !== water);
  const group = name => ({name, items:items.filter(item => aisle(item) === name)});
  const aisles = [[group("Protein & dairy"), group("Grains & noodles")], [group("Produce")], [group("Pantry")]];
  const byMeal = meals.map(meal => [{name:meal.name, items:meal.items.filter(item => item.key !== "water")}]);
  return {days, daily, protein:daily * days, meals, items, water, aisles, byMeal};
}

const grams = amount => Math.round(amount).toLocaleString("en-US") + " g";
const checkKey = days => "asian-haul-checked-" + days;
const isChecked = (item, checked) => checked[item.key] === grocerySignature(item);

function shopNote(item, days) {
  const [[unit, amount]] = item.units;
  if (unit !== "g") return "";
  if (item.key === "cooked rice") {
    // Approximate 2.6 times cooked yield. The cooked weight is the recipe target.
    const dryPerDay = Math.ceil(amount / days / 2.6 / 5) * 5;
    return "Start with about " + grams(dryPerDay * days) + " dry";
  }
  if (item.aisle === "Meat, seafood & eggs") return "Raw weight · " + (amount / 453.59237).toFixed(2) + " lb";
  if (item.key === "shelled edamame") return "Weigh without pods";
  return "";
}

export function haulText(haul, checked, measure, grouping = "aisles") {
  const {days, daily, meals, protein, water} = haul;
  const sections = haul[grouping].flat().map(group => [group.name, ...group.items.map(item => {
    const note = shopNote(item,days);
    return `[${isChecked(item, checked) ? "x" : " "}] ${item.name} · ${groceryQuantity(item,measure)}${note ? " (" + note + ")" : ""}`;
  })].join("\n"));
  return [`Asian grocery haul · ${days === 7 ? "7 days" : "1 day"} · 1 person\nAbout ${grams(protein)} protein${days === 7 ? " (" + grams(daily) + " per day)" : ""}`,
    meals.map(({name, recipe, cook}) => `${name} · ${recipe.name} × ${cook.servings}`).join("\n"),
    ...sections, `From the tap · ${groceryQuantity(water,measure)} water for the noodle dressing`].join("\n\n");
}

function listMarkup(groups, checked, measure, days) {
  return groups.map(column => `<div>${column.map(({name, items}) => `<section class="haul-group">
    <h3>${name}</h3>${items.map(item => {
      const hint = shopNote(item,days);
      return `<div class="haul-item">
        <label><input type="checkbox" data-buy="${item.key}" ${isChecked(item, checked) ? "checked" : ""}>
          <span>${item.name}${hint ? "<small>" + hint + "</small>" : ""}</span>
          <strong>${groceryQuantity(item,measure)}</strong>
        </label>${reading(item.name)}
      </div>`;
    }).join("")}</section>`).join("")}</div>`).join("");
}

export function haulPage(haul, {icon, dishPhoto, recipeRoute}) {
  const {days, daily, protein, meals} = haul;
  const week = days === 7;
  return `<div class="wrap haul" id="haul-page">
    <section aria-labelledby="haul-title">
      <div class="haul-head">
        <div>
          <div class="eyebrow">${icon("basket",18)} SHOPPING FOR ONE</div>
          <h1 id="haul-title">Asian grocery haul</h1>
        </div>
        <div class="haul-range" role="group" aria-label="Shopping period">
          <a href="#haul" ${week ? "" : 'aria-current="page"'}>1 day</a>
          <a href="#haul/week" ${week ? 'aria-current="page"' : ""}>7 days</a>
        </div>
      </div>
      <p class="haul-total"><strong>≈ ${grams(protein)} protein</strong>${week
        ? " · " + grams(daily) + " a day × 7 days. Repeat these three meals daily."
        : " across breakfast, lunch and dinner."}</p>
      <div class="haul-meals">${meals.map(({name,recipe,cook,protein}) => `
        <a href="${recipeRoute(recipe)}" data-recipe-portion="${cook.servings}">
          <div class="haul-picture">${dishPhoto(recipe,false,"")}</div>
          <div class="haul-dish"><div class="haul-meal-info"><span>${name}${week ? " × 7" : ""}</span>
            <strong>${grams(protein)} protein${week ? " / serving" : ""}</strong></div>
            <h2>${recipe.name}&nbsp;${icon("arrow-up",18)}</h2>
          </div>
        </a>`).join("")}
      </div>
    </section>
    <section class="haul-list" aria-labelledby="haul-list-title">
      <div class="haul-tools">
        <div class="haul-heading"><h2 id="haul-list-title">Shopping list</h2>
          <span role="status" data-haul-count></span></div>
        <button type="button" class="button dark" data-haul-copy>${icon("copy",17)} Copy list</button>
      </div>
      <div class="haul-options">
        <label><span>Group by</span> <select data-haul-group aria-label="Group shopping list by"><option value="aisles">Aisle</option><option value="byMeal">Meal</option></select></label>
        <label><input type="checkbox" data-haul-audio> Chinese &amp; audio</label>
        <button type="button" data-haul-reset disabled>Reset</button>
      </div>
      <textarea rows="7" readonly hidden aria-label="Shopping list to copy" data-haul-text></textarea>
      <div class="haul-columns"></div>
      <div class="haul-water"><p></p>${reading(haul.water.name)}</div>
    </section>
    <section class="haul-prep">
      <h2>${week ? "Prep for the week" : "Before you cook"}</h2>
      ${week ? `<p>Each recipe opens at seven servings. Portion and freeze the chicken and shrimp you won’t cook in the next day or two. Thaw in the fridge. Mix the oats the night before and slice the vegetables just before serving.</p>
        <p>Chill cooked food within 2 hours. Freeze portions for later in the week and reheat leftovers to 165°F / 74°C.</p>
        <a class="text-link" href="#plan/haul">Preview in This Week ${icon("arrow",16)}</a>`
        : "<p>For lunch, slice the vegetables and mix the dressing while the chicken marinates. At dinner, start the rice first and sear the shrimp last.</p>"}
      <p class="reference">Protein estimates use the original recipe portions. Brands, substitutions and cooked rice yields vary. <a href="https://fdc.nal.usda.gov/">USDA FoodData Central</a></p>
    </section>
  </div>`;
}

export function mountHaul(root, haul, {read, write, notice, measure, stopReading}) {
  const key = checkKey(haul.days);
  const checked = read(key, {});
  const list = root.querySelector(".haul-columns");
  const audio = root.querySelector("[data-haul-audio]");
  const group = root.querySelector("[data-haul-group]");
  const reset = root.querySelector("[data-haul-reset]");
  const text = root.querySelector("[data-haul-text]");
  const items = new Map(haul.items.map(item => [item.key, item]));
  const count = root.querySelector("[data-haul-count]");
  audio.checked = read("haul-audio",false);
  group.value = read("haul-group","aisles") === "byMeal" ? "byMeal" : "aisles";
  root.querySelector(".haul-water p").textContent = "From the tap · " + groceryQuantity(haul.water,measure) + " water for the noodle dressing.";

  function progress(save = false) {
    const done = haul.items.filter(item => isChecked(item,checked)).length;
    count.textContent = done + " of " + items.size + " checked";
    reset.disabled = done === 0;
    text.hidden = true;
    if (save && !write(key,checked)) notice("Couldn’t save these checks on this device.");
  }

  function display() {
    stopReading();
    root.classList.toggle("show-readings", audio.checked);
    list.innerHTML = listMarkup(haul[group.value],checked,measure,haul.days);
  }

  group.addEventListener("change", () => {
    write("haul-group",group.value);
    display();
  });
  audio.addEventListener("change", () => {
    stopReading();
    root.classList.toggle("show-readings", audio.checked);
    write("haul-audio",audio.checked);
  });
  list.addEventListener("change", event => {
    const item = items.get(event.target.dataset.buy);
    if (!item) return;
    if (event.target.checked) checked[item.key] = grocerySignature(item);
    else delete checked[item.key];
    progress(true);
  });
  reset.addEventListener("click", () => {
    for (const item of haul.items) delete checked[item.key];
    display();
    progress(true);
  });
  root.querySelector("[data-haul-copy]").addEventListener("click", async () => {
    const content = haulText(haul,checked,measure,group.value);
    try {
      await navigator.clipboard.writeText(content);
      notice("Shopping list copied.");
    } catch {
      text.value = content;
      text.hidden = false;
      text.focus();
      text.select();
      notice("Use Copy on the selected list.");
    }
  });
  display();
  progress();
}
