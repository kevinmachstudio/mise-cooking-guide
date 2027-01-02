# Mise

This repository serves two independent Netlify sites. Each branch has its own history and build configuration. Keep them separate when publishing changes.

| Site | Production branch | Published directory |
| --- | --- | --- |
| [Mise](https://mise-cooking-guide.netlify.app/) | [`main`](https://github.com/kevinmachstudio/mise-cooking-guide/tree/main) | `dist/` |
| [Bites & Detours](https://bitesanddetours.netlify.app/) | [`bites-and-detours`](https://github.com/kevinmachstudio/mise-cooking-guide/tree/bites-and-detours) | `out/` |

For restaurant and activity updates, edit `lib/places.ts` on `bites-and-detours` and push that branch. The rest of this page covers Mise.

A static field guide for home cooking. Plan meals for the week, match recipes to the ingredients you have, browse regional and restaurant-inspired recipes, and look up pantry staples.

## Daily cooking

Mise opens on **Today**. The meals and portions come from **This Week**. Tap an empty slot to pick a recipe, or open a planned dish to cook it. Check off prep tasks for today and see what you may need to thaw in the fridge for tomorrow. Your daily suggestion skips recipes you’ve tried or scheduled this week.

- **Plan my week** previews seven days for one person. Tap the protein ring to change the default goal of 160 g. Suggestions use the 17 recipes with protein estimates, prioritize shared groceries and skip dishes rated “Make again? No”. The preview keeps scheduled meals by default. If a dish has no estimate, the remaining meals aim for their share of the daily goal. The total only counts known estimates. Use **Undo** in the calendar to reverse the last edit.
- **Cook tonight** ranks dishes against ingredients on hand. Add optional use-by dates, prioritize the next three days or look for ingredients shared with the weekly plan. An ingredient past its date stays visible until you remove it, and no longer counts toward matches. Check quantities and food safety before cooking. Both this view and **Recipes** offer 15, 30 and 60 minute filters.
- **Cook mode** shows one step at a time, with adjustable timers and screen wake lock on supported devices. Keep cook mode open for timer alerts. **Finish & rate** fills in elapsed minutes and opens the personal rating form. Mark a dish mastered to progress through **Cooking levels**. All dishes stay searchable in **Recipes**.

Ratings, prep checklists, the goal and inventory dates are local to this browser and included in **More → Kitchen data** backups.

## Run locally

```sh
python3 -m http.server 8787 --directory dist
```

Open [localhost:8787](http://localhost:8787). The weekly calendar, submitted ingredient lists, lunch choices, portion counts, and grocery checkmarks are stored in the browser. After editing files in `dist/`, run `node scripts/build-offline.mjs` to refresh the service worker and its cache version.

Select **Install** in the header for the browser prompt or home-screen instructions. Open the installed app once while online and check **App & offline access** in the footer. Once the guide is ready, the built-in recipes, images, search, planner, and saved kitchen data work offline. External source links require a connection.

Open **My notes** in a recipe to write personal cooking notes. Notes save automatically in that browser. **Copy notes** copies their plain text for pasting elsewhere.

Tap the heart on a recipe card or the **Favorite** button inside a recipe. Find saved recipes under **Recipes → Favorites** or use **Favorites** on the planner’s recipe shelf. Your browser remembers them and includes them in kitchen backups.

On **This Week**, use **Kitchen data** to copy all recipe notes or transfer saved data with a JSON backup. Restoring a backup keeps other local entries and gives the file priority where it supplies the same note, calendar slot, checklist, or setting.

Use **Change → Quick swaps** on a planned meal to see faster, higher-protein, or ingredient-based alternatives and preview changes to weekly groceries. **Share week** copies the displayed plan and grocery checklist as text, including batch sizes and leftover sources.

Open **Groceries** on the weekly planner and group the list by **Store aisle** or **Cuisine**. Ingredients used by several cuisines appear once with their total quantity. The **Grocery guide** under Pantry has a searchable directory with cuisine, ingredient type, and store filters.

Drag from anywhere in a filled meal cell to transfer it to a different day or meal slot. On a touchscreen, touch and hold the cell before dragging. A filled destination swaps the two meals. Drop on a day heading to keep the same meal time, or press **Move** to pick a slot.

Where available, switch between **Original**, **Restaurant-style**, and **Fitness** versions. The chosen version has its own measured quantities and directions and scales with the recipe's serving control. The calendar and groceries use Original quantities.

Weekday calendar slots use the lunch plan until edited. Weekly templates preview and apply a full week of meals with daily estimated protein and calories. The sauce calculator filters by style and use, and the seafood directory links to five recipes or transferable methods per fish.

The Nutrition & Longevity guide links to primary studies and public-health guidance. Its hero uses a generated editorial photo of a Japanese-inspired lunch with tofu, greens, sweet potato, and noodles.

In **Nutrition**, open **Food hacks** for seven ingredient prep techniques and **Protein orders** for example takeout builds and per-serving comparisons from published U.S. menus.

## Recipe library

Open the [library](https://mise-cooking-guide.netlify.app/#restaurants) and search by dish, ingredient or publisher. Filters are part of the URL. Try [Made With Lau chicken recipes](https://mise-cooking-guide.netlify.app/#restaurants?source=lau&type=Chicken). **View recipe** opens the ingredients and method in Mise. On a phone, **Jump to method** skips the ingredient list.

Mise includes 145 built-in recipes and 2,872 imported dishes. Its 3,151 distinct source links come from The Woks of Life, Doobydobap, Made With Lau, Maangchi, Just One Cookbook, W2 Kitchen and TVB. Each dish has one calendar identity, shopping list, favorite and set of personal notes. For imported dishes, Mise uses the first publisher’s version throughout. Other versions are listed separately. A few guides have adapted lists, such as the Pupu Platter assembly suggestions and the homemade Duo Jiao recipe accompanying the condiment guide.

The [Just One Cookbook collection](https://mise-cooking-guide.netlify.app/#restaurants?source=joc) includes 1,026 public recipe pages plus a sashimi plating guide. The Japanese and English editions of shoyu ramen share one dish. Of the 1,026 dishes, 993 are new and 33 also appear elsewhere in Mise. This is a snapshot of the public recipe index and sitemap. When a recipe lists alternative batches or fillings, check the note above the ingredients to see which version goes on the grocery list.

The [tableware picks](https://mise-cooking-guide.netlify.app/#restaurants?source=joc&q=tableware) include [chawanmushi](https://mise-cooking-guide.netlify.app/#recipe/joc-chawanmushi), linked directly from [the guide](https://www.justonecookbook.com/the-ultimate-guide-to-japanese-tableware/). Mise selected the other 21 dishes to illustrate ways to use the tableware.

Choose [W2 Kitchen](https://mise-cooking-guide.netlify.app/#restaurants?source=w2) for Evan Yu’s recipes or [Chef Lee · 鼎爺](https://mise-cooking-guide.netlify.app/#restaurants?source=ding) for Lee Ka-ting’s TVB demonstrations. Tap **Watch** on the cover to play the video in Mise. YouTube requires an internet connection. Ingredients, directions and groceries work offline. The two collections span 23 videos covering 25 recipes, including five demonstrations paired with existing dishes. Where the creator published quantities, Mise uses them with condensed directions. TVB dishes use suggested home measurements and timing, marked on each recipe. Shared episodes can cover two dishes with separate grocery lists.

Select **Plan** on a card or **Add to week** inside a recipe. Mise uses the serving selection to scale the recipe’s ingredients and automatically update weekly groceries. When a source lists a range of servings, Mise uses the lower number. An unclear yield or a yield in pieces counts as one batch per cooking slot. Leftovers share the original batch. Unmeasured items appear as **As needed**. The shopping list skips tap water and combines compatible quantities. Preparation details, original quantities and instructions remain in the recipe. The text of the method always describes the original batch.

After offline installation, ingredients and condensed cooking steps are available for all dishes. The steps are generated from recipe cards with some individual corrections. Check the publisher credit if something looks unusual. The Netlify site also requests full directions for an opened or planned recipe when available and caches them in that browser. Just One Cookbook, Maangchi and a few guides use the bundled notes. External photos need a connection. A bowl illustration takes their place offline. The ingredient dictionary provides pronunciation buttons for matching names.

### Updating the collection

Use a stable ID per dish in `dist/recipe-index.js`. Reuse the built-in ID and omit `name` for an existing Mise recipe. For each new dish add a name, publisher sources in preferred order, a yield and grouped ingredient lines in `dist/publisher-pantry.js`, and grouped cooking notes in the `dist/cook/` file chosen by `methodFile(id)` in `dist/publisher-view.js`. Keep the primary source, ingredients and method together. The reader in `netlify/functions/recipe-reader.mjs` only takes recognized recipe IDs. The reader and bundle use the same group format of a heading paired with an array of lines.

Run `npm ci` and `npm test` with Node 24 to check search, sources, ingredient parsing, grocery generation, offline instructions, built-in pronunciations and the haul. Run `npm run build` to refresh the offline cache.

## Asian grocery haul

Open [one day](https://mise-cooking-guide.netlify.app/#haul) or [seven days](https://mise-cooking-guide.netlify.app/#haul/week) to shop for one person. The week repeats the three recipes daily. The list groups groceries by aisle or meal, includes the original quantities, and keeps a separate checklist for each period on this device. The dry rice estimate assumes about 2.6 times its weight after cooking. Use the cooked weight in the recipe.

The planner offers the same menu under **Weekly templates**. Previewing the haul leaves the existing calendar intact. Only applying a template replaces the selected week.

Keep the menu in `asianHaulDay()` in `dist/meal-templates.js`. Protein totals come from the ingredient weights and nutrient estimates before rounding. Run `node scripts/check-haul.mjs` to verify the servings, nutrition, shopping lists and planner template. The black sesame berry oats photo is a generated illustration.

## Ingredient names and audio

Tap **Cantonese** or **Mandarin** beside an ingredient to hear its name. Tap again to stop. English quantities and preparation notes stay visible. Hong Kong Cantonese uses traditional characters and numbered Jyutping. Mandarin uses simplified characters and tone-marked Pinyin. Try searching the pantry for `冬菇`, `dung1 gu1`, `香菇` or `xiang gu`.

Mise caches the clips with the rest of the app for offline playback. If a clip cannot play, Mise tries an installed local voice for the selected language. Audio is synthetic and some regional names or pronunciations may vary. The readings were prepared with ToJyutping, OpenCC, pypinyin and manual corrections. The [sherpa-onnx speech models](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models) used were [xiaomaiiwn's Cantonese VITS](https://huggingface.co/xiaomaiiwn/vits-cantonese) and Mandarin Matcha Icefall Baker with [Vocos](https://github.com/k2-fsa/sherpa-onnx/releases/tag/vocoder-models). This is a personal guide. The Mandarin model was trained on [DataBaker's noncommercial dataset](https://en.data-baker.com/datasets/freeDatasets/).

### Adding ingredients

Add an English key to `dist/ingredient-names.js` with both Chinese names and one romanized syllable per character. An existing pronunciation automatically shares the same audio. For new pronunciations, save standalone MP3 clips without ID3 tags under a working folder outside `dist/`. Use the exact spelling on the button as the file name, for example `yue/dung1 gu1.mp3` and `cmn/gān xiāng gū.mp3`.

Run `node scripts/pack-pronunciations.mjs PATH_TO_FOLDER` to incorporate the new recordings. The script keeps the other clips and indexes complete MP3 byte ranges in packs of up to 32. Run `node scripts/check-cantonese.mjs` to check both languages across recipes, variants, groceries, sauces, the pantry and cut guides. Rebuild the offline cache before deploying.

## Deploy

Push to `main` on `kevinmachstudio/mise-cooking-guide` to publish [Mise](https://mise-cooking-guide.netlify.app/). Netlify's GitHub App builds the commit using `netlify.toml` and publishes `dist/` automatically. No local Netlify login or manual upload is needed for a normal release. Check the commit and build result in [Netlify deploys](https://app.netlify.com/projects/mise-cooking-guide/deploys).

GitHub Pages publishes separately through the existing Actions workflow. Both builds run `node scripts/build-offline.mjs` so the offline cache reflects the published files.

## Recipe and image sources

Every recipe links to its published source. The site's portions, ingredient combinations, and estimated macros are adaptations; the adaptations have not been independently kitchen-tested. The generated images illustrate the dishes.

The restaurant collection links to menus, restaurant reporting, and 2026 dining guides. The recipes are written for home kitchens. The built-in image generator created cookbook-style illustrations of the adaptations, including the Bay Area soups, four dim sum dishes, and the regional restaurant picks in `dist/assets/`.

The cookbook-style images in `dist/assets/` also illustrate the California Fish Grill and Panda Express dishes, Koi Palace dim sum, and mainland Chinese and Hong Kong recipes.

The Italian and Asian fusion collections cite culinary references, menus, or chef interviews on each recipe. Their JPEG photos use two ImageGen cookbook contact sheets, with warm rustic Italian plating and California-style restaurant plating for the home adaptations.

The built-in image generator produced an overhead editorial photo of soy-glazed chicken, rice, edamame, and purple cabbage on a dark table, plus a nine-photo grid of the other lunch dishes. The individual WebP images are in `dist/assets/`.
