import { combineRecipes } from "./recipe-directory.js";
import { recipes, ingredients } from "./food.js";
import { restaurantRecipes } from "./restaurants.js";
import { regionalRecipes } from "./chinese-recipes.js";
import { templateRecipes } from "./meal-templates.js";
import { italianRecipes } from "./italian-fusion.js";
import { homeRecipes } from "./home-recipes.js";
import { breakfastRecipes } from "./breakfast-recipes.js";
import { blackSesameRecipes } from "./black-sesame-recipes.js";
import { nashvilleSandwich } from "./nashville-sandwich.js";
import { asianCutRecipes } from "./asian-cut-recipes.js";
import { savedRecipeAdditions } from "./saved-recipe-additions.js";
import { regionalChickenRice, vietnameseFiveSpiceChicken } from "./regional-chicken-rice.js";
import { mealPicks } from "./meal-picks.js";
import { sweetPotatoFries } from "./culinary-clips.js";

export const homeCollection = [sweetPotatoFries, ...mealPicks, ...regionalChickenRice, vietnameseFiveSpiceChicken, ...savedRecipeAdditions, nashvilleSandwich, ...breakfastRecipes, ...blackSesameRecipes, ...asianCutRecipes, ...homeRecipes];
export const localRecipes = [...restaurantRecipes, ...regionalRecipes, ...italianRecipes, ...homeCollection, ...recipes, ...templateRecipes];
export const allRecipes = combineRecipes(localRecipes);

export function recipeIngredients(r) {
  if (r.displayItems) return r.displayItems;
  if (r.servings) return r.items;
  return r.items.map(([id,amount]) => [amount,ingredients[id][1],ingredients[id][0]]);
}
