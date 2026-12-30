export const savedRecipeVideos = {
  "sweet-and-sour-ribs": {id:"ycOsB5q7J-0",title:"Sweet and Sour Ribs · Saved YouTube video",note:"The written recipe is a Mise home-kitchen version."},
  "waffle-fries": {id:"XqeEnzm5VNs",title:"Waffle fries · Saved YouTube Short",short:true,note:"The written recipe is a Mise oven-baked version."},
  "roast-potatoes": {id:"8H10YQzEb-c",title:"Roast potatoes · Saved YouTube Short",short:true,note:"The written recipe is a Mise home-kitchen version."},
  "sweet-potato-fries": {id:"7URIUFUgtxw",title:"Sweet Potato Fries Like a Chef · Fallow",short:true,note:"The recipe above is a Mise oven-baked version. This Short shows Fallow’s technique."},
  "japanese-tofu-miso-soup": {id:"Io5PTJ_ufds", title:"The Lazy Japanese Soup I Make To Fight Brain Fog · Dan Martin"},
  "hainanese-chicken-rice": {
    id:"cXjOFDtP2ms", title:"Rice Cooker Hainanese Chicken and Rice · feedthepudge",
    note:"The video shows a one-pot rice cooker method. For this recipe, you can also cook the seasoned rice in your rice cooker and poach the chicken separately, as written. If you cook the chicken with the rice, check that it reaches 165°F / 74°C before serving."
  },
  "pickled-carrot-daikon": {id:"b39ZUR5MshE", title:"Vietnamese Pickled Daikon & Carrots · Tasty Like Whoa"},
  "beijing-beef-eye-of-round": {id:"y0_nlPcNoeY", title:"Beijing Beef with an affordable cut · Ian Fujimoto", short:true},
  "mongolian-flank-steak": {id:"gKwlkswK8qQ", title:"Mongolian Beef · Two Plaid Aprons", short:true}
};

export const savedRecipeReferences = [
  ["Potato hack · Ahmad Noori’s YouTube Short","#nutrition/food-hacks/potato-hack"],
  ["Cookie inspiration · saweeeties photo gallery","https://x.com/saweeeties/status/2123472268101894282?s=12"],
  ["Be a middleman · saved article about reselling","https://x.com/moger2882/status/2123015863989043663?a=6HNyKoExD1SIip6bokc&s=46"]
];

export const savedRecipeAdditions = [
  {
    id:"gochugaru-tuna",name:"Spicy Sesame Canned Tuna",origin:"Mise home kitchen",cuisine:"Korean-inspired",animal:"Seafood",time:5,active:5,servings:1,
    desc:"A five-minute, no-cook snack with grated garlic, green onions and a little heat from gochugaru.",
    items:[[1,"can","Albacore tuna (5 oz / 142 g), drained"],[.5,"tsp","Grated garlic"],[2,"tbsp","Green onions, thinly sliced"],[1,"tsp","Sesame seeds"],[1,"tsp","Sesame oil"],[1,"tsp","Soy sauce, to taste"],[.5,"tsp","Gochugaru"]],
    steps:[
      "Drain the tuna. Leave it in large flakes so it keeps some texture.",
      "Stir the grated garlic, sesame oil, gochugaru and half the soy sauce together in a small bowl.",
      "Fold in the tuna and most of the green onions. Taste before adding the remaining soy sauce. Finish with the sesame seeds and the rest of the green onions."
    ],
    swap:"Any canned tuna works. If yours is packed in oil, start with half the sesame oil and adjust to taste.",
    store:"Refrigerate leftovers promptly in a covered container. Serve cold with the sesame seeds sprinkled on just before eating."
  },
  {
    id:"coconut-shrimp",name:"Coconut Shrimp",origin:"Mise home kitchen",cuisine:"American",animal:"Seafood",time:30,active:25,servings:4,
    desc:"Juicy shrimp in a crisp coconut and panko crust, with a sweet chili and lime dip.",
    items:[[450,"g","Large raw shrimp, peeled and deveined"],[50,"g","All-purpose flour"],[.5,"tsp","Fine salt"],[2,"","Large eggs"],[65,"g","Unsweetened shredded coconut"],[45,"g","Panko breadcrumbs"],[500,"mL","Neutral frying oil, as needed"],[4,"tbsp","Thai sweet chile sauce"],[1,"tbsp","Fresh lime juice"]],
    steps:[
      "Stir the sweet chile sauce and lime juice together in a small serving bowl. Set the dip aside. Pat the thawed shrimp dry, leaving the tails on if you like.",
      "Mix the flour and salt in one shallow bowl. Beat the eggs in a second bowl. Mix the coconut and panko in a third.",
      "Dust each shrimp with flour, shake off the excess, then dip it in the egg. Press the coconut mixture onto both sides. Let the breaded shrimp rest on a tray for 5 minutes so the coating sticks.",
      "Heat ½ inch (1.25 cm) of oil in a deep, heavy skillet to 340°F / 170°C. Fry a few shrimp at a time for 1–2 minutes per side, until golden and opaque throughout, about 145°F / 63°C inside. Skim off loose coconut between batches so it doesn’t burn.",
      "Drain on a wire rack and serve hot with the sweet chili and lime dip."
    ],
    swap:"If you have large coconut flakes, chop them into short shreds so they cling to the shrimp.",
    store:"Keep the dip in a separate container. For a crisp coating, reheat the shrimp on a rack in a 375°F / 190°C oven."
  },
  {
    id:"sweet-and-sour-ribs",name:"Sweet and Sour Pork Ribs",origin:"Chinese home cooking",cuisine:"Chinese",animal:"Pork",time:65,active:20,servings:4,
    desc:"Tender pork ribs glazed with sugar, soy sauce, and Chinese black vinegar.",
    items:[[900,"g","Pork spare ribs, cut into individual ribs"],[1,"tbsp","Neutral oil"],[4,"","Slices fresh ginger"],[2,"tbsp","Shaoxing wine"],[2,"tbsp","Light soy sauce"],[3,"tbsp","Sugar"],[3,"tbsp","Chinkiang black vinegar, divided"],[400,"mL","Water"],[1,"tsp","Toasted sesame seeds (optional)"]],
    steps:[
      "Pat the ribs dry. Heat the oil in a wide pot over medium-high heat and brown the ribs in batches.",
      "Return the ribs to the pot with the ginger, Shaoxing wine, soy sauce, sugar, 2 tablespoons of vinegar, and water. Bring to a simmer, cover, and cook gently for 35–45 minutes, until fork-tender.",
      "Uncover and simmer, turning the ribs occasionally, until the sauce is glossy and coats the meat, about 8–12 minutes. Stir in the remaining vinegar to taste and finish with sesame seeds."
    ],
    swap:"Use unseasoned rice vinegar if Chinese black vinegar is unavailable and adjust to taste.",
    store:"Refrigerate for up to 3 days. Reheat with a splash of water."
  },
  {
    id:"waffle-fries",name:"Waffle Fries",origin:"Home cooking",cuisine:"American",animal:"Vegetables",time:45,active:15,servings:3,
    desc:"Lattice-cut russet potatoes with crisp edges, baked on a sheet pan.",
    items:[[600,"g","Russet potatoes"],[2,"tbsp","Neutral oil"],[.5,"tsp","Fine salt"],[.5,"tsp","Paprika (optional)"]],
    steps:[
      "Heat the oven to 425°F / 220°C. Scrub the potatoes. Use a mandoline fitted with a waffle blade and its hand guard. Rotate the potato 90 degrees between cuts and slice thinly enough to open the lattice.",
      "Rinse off surface starch and pat the slices very dry. Toss with oil and spread in one layer on a baking sheet, leaving space between pieces.",
      "Bake for 25–30 minutes, flipping halfway. Remove thinner pieces as they turn golden and crisp. Season with salt and paprika before serving."
    ],
    swap:"Use garlic powder or Cajun seasoning in place of paprika.",
    store:"Refrigerate for up to 3 days and re-crisp in a hot oven."
  },
  {
    id:"roast-potatoes",name:"Crispy Roast Potatoes",origin:"Home cooking",cuisine:"British",animal:"Vegetables",time:65,active:15,servings:4,
    variation:"parmesan-roasted-potatoes",
    desc:"Parboiled potatoes with rough, golden edges and fluffy centers.",
    items:[[900,"g","Russet or Yukon Gold potatoes"],[3,"tbsp","Neutral oil"],[1,"tsp","Fine salt, plus more for the boiling water"],[1,"tsp","Chopped rosemary (optional)"]],
    steps:[
      "Heat the oven to 450°F / 230°C. Peel the potatoes and cut them into roughly 2-inch chunks.",
      "Boil in salted water for 8–10 minutes, until a knife can pierce the edges with some resistance at the center. Drain, let steam dry for 2 minutes, then shake the colander gently to roughen the edges.",
      "Toss with the oil and spread on a rimmed baking sheet. Roast for 35–45 minutes, turning after 20 minutes, until deeply golden and tender. Season with salt and rosemary."
    ],
    swap:"Use thyme instead of rosemary, or add a little garlic powder in the final 10 minutes.",
    store:"Refrigerate for up to 3 days and reheat in a hot oven."
  },
  {
    id:"parmesan-roasted-potatoes",name:"Garlic Parmesan Roasted Potatoes",origin:"Cooking with Chris",cuisine:"Italian-inspired",animal:"Vegetables",time:55,active:10,servings:4,
    variation:"roast-potatoes",
    desc:"Quartered potatoes go straight into the oven with garlic, oregano and grated Parmesan. Turn them every 15 minutes for crisp edges on all sides.",
    items:[[900,"g","Yukon Gold potatoes, small"],[2,"tbsp","Olive oil"],[.75,"tsp","Fine salt"],[.5,"tsp","Ground black pepper"],[1,"tsp","Dried oregano"],[1,"tsp","Garlic powder"],[40,"g","Grated Parmesan"]],
    steps:[
      "Heat the oven to 425°F / 220°C. Scrub and dry the potatoes, then cut each one into quarters.",
      "Toss the potatoes with olive oil, salt, pepper, oregano, garlic powder and grated Parmesan. Spread them cut side down in a single layer on a rimmed sheet pan.",
      "Roast for 45 minutes, turning the pieces at 15 and 30 minutes. Serve when the edges are golden and crisp and a fork slides easily into the centers."
    ],
    swap:"Small red potatoes also work. Choose potatoes of a similar size so the quarters cook evenly.",
    store:"Refrigerate leftovers in a covered container. Reheat on a sheet pan in a hot oven to crisp the edges again."
  },
  {
    id:"japanese-tofu-miso-soup",name:"Japanese Tofu & Wakame Miso Soup",origin:"Japanese home cooking",cuisine:"Japanese",animal:"Vegetables & tofu",time:15,active:10,servings:2,
    desc:"An everyday dashi soup with soft tofu, wakame, and miso. The linked video is a separate Japanese soup reference.",
    items:[[480,"mL","Dashi"],[150,"g","Soft or silken tofu"],[2,"tsp","Dried wakame"],[1.5,"tbsp","White or awase miso"],[1,"","Scallion"]],
    steps:[
      "Bring the dashi to a gentle simmer. Add cubed tofu and wakame and heat for about 2 minutes.",
      "Turn off the heat. Stir the miso with a ladle of hot broth until smooth, then mix it back into the pot. Taste and adjust.",
      "Garnish with sliced scallion and serve warm."
    ],
    swap:"Use kombu-shiitake dashi for a vegetarian soup, or add sliced mushrooms.",
    store:"Refrigerate for up to 2 days and warm gently without boiling."
  },
  {
    id:"shrimp-tempura-don",name:"Shrimp Tempura Don (Tendon)",origin:"Japan",cuisine:"Japanese",animal:"Seafood",time:40,active:30,servings:2,
    desc:"Shrimp and vegetable tempura over steamed rice with a sweet soy-dashi sauce.",
    items:[[8,"","Large raw shrimp, peeled and deveined"],[100,"g","Sweet potato, sliced ¼ inch thick"],[6,"","Green beans"],[6,"","Shiso leaves (optional)"],[1,"","Large egg, cold"],[160,"mL","Ice-cold water"],[100,"g","All-purpose flour, divided"],[650,"mL","Neutral frying oil, as needed"],[360,"g","Cooked Japanese short-grain rice"],[80,"mL","Dashi"],[2,"tbsp","Soy sauce"],[2,"tbsp","Mirin"],[1,"tsp","Sugar"]],
    steps:[
      "Simmer dashi, soy, mirin, and sugar for 3–4 minutes for the sauce. Pat the shrimp and vegetables dry and warm the rice.",
      "Heat about 1½ inches of oil to 340°F / 170°C. Beat the egg with the cold water, then stir in roughly four-fifths of the flour with chopsticks. Leave small lumps. Use the remaining flour to dust the shrimp and vegetables.",
      "Dip and fry in batches, starting with the sweet potato. Cook until crisp and the vegetables are tender. Cook shrimp to 145°F / 63°C, or until firm and opaque throughout. Drain on a rack.",
      "Spoon a little sauce over the rice, arrange the tempura on top, and serve the remaining sauce alongside."
    ],
    swap:"Use kabocha, eggplant, or mushrooms in place of the sweet potato.",
    store:"Tempura is best fresh. Chill leftovers promptly and re-crisp in a hot oven."
  },
  {
    id:"spicy-garlic-beef-croquettes",name:"Spicy Garlic Beef Croquettes",origin:"Home cooking",cuisine:"International",animal:"Beef",time:120,active:45,servings:8,pieces:16,
    desc:"Panko-crusted potato croquettes with a dry, spicy garlic beef center.",
    source:["ann_ann886","Spicy garlic beef croquettes · original post","https://x.com/ann_ann886/status/2123370719715225681?s=12"],
    items:[[450,"g","Ground beef"],[1,"tbsp","Olive oil"],[1,"","Small onion"],[4,"cloves","Garlic"],[1.5,"tsp","Smoked paprika, divided"],[1,"tsp","Ground cumin"],[.5,"tsp","Dried oregano"],[.5,"tsp","Red pepper flakes"],[1,"tbsp","Tomato paste"],[1,"tsp","Worcestershire sauce"],[60,"mL","Beef broth"],[2,"tbsp","Chopped parsley"],[900,"g","Russet or Yukon Gold potatoes"],[3,"tbsp","Unsalted butter"],[80,"mL","Warm milk, as needed"],[1,"","Egg yolk"],[.75,"cup","Grated Parmesan, divided (part optional)"],[.75,"tsp","Fine salt, plus more to taste"],[.5,"tsp","Ground black pepper"],[.5,"cup","All-purpose flour"],[2,"","Large eggs"],[1.5,"cups","Panko"],[1,"tsp","Garlic powder"],[700,"mL","Neutral frying oil, as needed"]],
    steps:[
      "Brown the crumbled beef in olive oil to 160°F / 71°C. Cook the diced onion until soft, then add garlic, 1 teaspoon paprika, cumin, oregano, and flakes. Stir in tomato paste, Worcestershire, and stock. Reduce until almost dry, then add parsley and chill.",
      "Boil peeled potato cubes until tender. Drain, steam-dry for 5 minutes, and mash. Mix in butter, only enough milk to keep the mash firm, egg yolk, salt, pepper, and up to ½ cup Parmesan. Chill both mixtures at least 30 minutes.",
      "Flatten small portions of potato around a teaspoon of filling at a time, seal them, and shape 16 ovals. Coat in flour, beaten eggs, then panko mixed with the remaining Parmesan, paprika, and garlic powder. Chill again for 20–30 minutes.",
      "Fry in batches at 350°F / 175°C until crisp and hot through, about 3 minutes. Reheat the filling to 165°F / 74°C and make sure the potato shell sets. Drain on a wire rack."
    ],
    swap:"Use gochujang in place of chile flakes or omit the optional Parmesan in the mash.",
    store:"Chill cooked croquettes promptly for up to 3 days. Reheat in an oven or air fryer to 165°F / 74°C."
  },
  {
    id:"pickled-carrot-daikon",name:"Vietnamese Pickled Carrot & Daikon (Đồ Chua)",origin:"Vietnam",cuisine:"Vietnamese",animal:"Vegetables",time:50,active:15,servings:8,
    desc:"Sweet-tangy pickled carrot and white daikon radish for bánh mì, rice, and grilled meat.",
    items:[[170,"g","Carrots"],[230,"g","Daikon radish"],[1,"tsp","Fine salt"],[3,"tbsp","Sugar"],[160,"mL","Unseasoned rice vinegar"],[160,"mL","Water"]],
    steps:[
      "Cut carrot and daikon into fine matchsticks. Toss with salt, rest for 10 minutes, then rinse and squeeze out extra moisture.",
      "Stir sugar into the water and vinegar until dissolved. Pack the vegetables in a clean jar and pour over enough brine to cover them.",
      "Refrigerate at least 30 minutes before serving. The flavor is better after a few hours."
    ],
    swap:"Use white distilled vinegar for a sharper brine. Add more sugar to taste.",
    store:"Keep covered in the refrigerator and use within 1 week. These are refrigerator pickles."
  },
  {
    id:"beijing-beef-eye-of-round",name:"Beijing Beef with Eye of Round",origin:"Chinese American takeout",cuisine:"Chinese American-inspired",animal:"Beef",time:35,active:25,servings:3,
    desc:"A budget-friendly eye-of-round stir-fry with a crisp coating, peppers, onions, and tangy sauce.",
    items:[[420,"g","Beef eye of round"],[1,"tbsp","Light soy sauce"],[1,"","Egg white"],[55,"g","Cornstarch"],[4,"tbsp","Neutral oil, plus more as needed"],[1,"","Red bell pepper"],[1,"","Small onion"],[2,"cloves","Garlic"],[3,"tbsp","Ketchup"],[1.5,"tbsp","Rice vinegar"],[2,"tbsp","Brown sugar"],[2,"tbsp","Water"],[1,"tsp","Sambal or chile garlic sauce (optional)"]],
    steps:[
      "Slice the eye of round very thinly across the grain. Toss with soy and egg white. Stir ketchup, vinegar, sugar, water, and chile sauce together.",
      "Let excess egg white drip off, then coat the beef in cornstarch. Heat oil in a wide skillet and shallow-fry in batches until crisp and 145°F / 63°C. Rest the beef for at least 3 minutes.",
      "Pour off all but a thin film of oil. Stir-fry chunks of pepper and onion until crisp-tender, then add minced garlic. Bubble the sauce briefly and toss the beef through it right before serving."
    ],
    swap:"Flank or sirloin can replace eye of round. Omit chile sauce for a milder glaze.",
    store:"Chill the beef and sauce separately if prepping ahead. Reheat beef to 165°F / 74°C."
  },
  {
    id:"korean-oxtail-noodle-soup",name:"Korean Oxtail Noodle Soup",origin:"Korean gomtang-inspired",cuisine:"Korean",animal:"Beef",time:210,active:30,servings:4,
    desc:"A clear Korean-style oxtail broth with tender meat, wheat noodles, and scallions.",
    source:["Instagram","Korean oxtail noodle soup · saved reel","https://www.instagram.com/reels/Df3XX0UJ43S/"],
    items:[[1.1,"kg","Cross-cut oxtail"],[2.4,"L","Water, plus extra for blanching"],[180,"g","Korean radish or daikon"],[6,"cloves","Garlic"],[1,"","Small onion"],[4,"","Scallions"],[160,"g","Dry somyeon or thin wheat noodles"],[1,"tsp","Fine salt, plus more to taste"],[.5,"tsp","Ground black pepper"]],
    steps:[
      "Cover oxtail with cold water, bring to a boil, and blanch for 8–10 minutes. Drain and rinse the oxtail and wash the pot.",
      "Add measured water, onion, garlic, and two scallions. Simmer gently and skim as needed until the meat is tender, about 2½–3 hours. Add thick slices of radish for the last 25 minutes.",
      "Strain the broth and skim the fat. Pull some meat off the bones. Cook and rinse the noodles separately, then divide among bowls and ladle over hot broth, meat, and radish. Season and top with sliced scallions."
    ],
    swap:"Use rice noodles or omit them and serve with rice. Add a spoonful of soy sauce to the bowl if desired.",
    store:"Cool broth promptly in shallow containers and refrigerate for 3–4 days or freeze. Store noodles separately."
  },
  {
    id:"mongolian-flank-steak",name:"Mongolian Beef with Flank Steak",origin:"Chinese American takeout",cuisine:"Chinese American-inspired",animal:"Beef",time:30,active:20,servings:3,
    desc:"Thin strips of flank steak and scallions in a glossy garlic-ginger soy glaze.",
    items:[[450,"g","Flank steak"],[45,"g","Cornstarch"],[4,"tbsp","Neutral oil"],[3,"cloves","Garlic, minced"],[12,"g","Ginger, minced"],[3,"tbsp","Light soy sauce"],[65,"mL","Water"],[2.5,"tbsp","Brown sugar"],[4,"","Scallions"],[.25,"tsp","Chile flakes (optional)"]],
    steps:[
      "Slice beef thinly across the grain and dust with starch. Whisk soy sauce, water, and brown sugar together.",
      "Shallow-fry in an uncrowded skillet until browned and 145°F / 63°C, then rest at least 3 minutes on a rack. Leave a thin film of oil in the pan.",
      "Stir-fry garlic, ginger, and optional chile briefly. Add the sauce and boil until glossy and slightly reduced. Add scallion lengths and toss with the beef just before serving."
    ],
    swap:"Use sirloin if flank steak is unavailable. Adjust sugar and serve with plain rice to balance the glaze.",
    store:"Refrigerate for 3–4 days or keep cooked beef and sauce separate for a crispier reheat."
  },
  {
    id:"honey-walnut-shrimp",name:"Honey Walnut Shrimp",origin:"Chinese American restaurant cooking",cuisine:"Chinese American-inspired",animal:"Seafood",time:35,active:25,servings:3,
    desc:"Crisp shrimp in a light honey-mayo coating with candied walnut halves.",
    items:[[450,"g","Large raw shrimp, peeled and deveined"],[70,"g","Walnut halves"],[60,"g","Granulated sugar"],[75,"mL","Water"],[1,"","Egg white"],[60,"g","Cornstarch"],[500,"mL","Neutral frying oil, as needed"],[3,"tbsp","Mayonnaise"],[1,"tbsp","Honey"],[1,"tbsp","Sweetened condensed milk"],[2,"tsp","Lemon juice"],[.25,"tsp","Fine salt"]],
    steps:[
      "Boil sugar and water, add the walnuts, and simmer for about 3 minutes. Lift them onto parchment to cool. Whisk mayonnaise, honey, condensed milk, and lemon juice.",
      "Pat shrimp dry and toss with salt and beaten egg white, then coat lightly with starch. Fry in small batches at 350°F / 175°C until crisp and 145°F / 63°C, or firm and opaque throughout. Drain on a rack.",
      "Toss the warm shrimp lightly with the dressing, scatter the walnuts over the top, and serve."
    ],
    swap:"Use pecans if you prefer. Replace condensed milk with a little more honey to taste.",
    store:"Keep shrimp, walnuts, and dressing separate when making ahead. Re-crisp refrigerated cooked shrimp in the oven before dressing."
  },
  {
    id:"char-siu-cheung-fun",name:"Char Siu Cheung Fun (叉燒腸粉)",origin:"Cantonese dim sum",cuisine:"Cantonese",animal:"Pork",time:45,active:30,servings:4,dimSum:true,
    desc:"Soft steamed rice noodle rolls filled with chopped char siu and served with sweet soy sauce.",
    source:["Red House Spice","Rice noodle rolls · method reference","https://redhousespice.com/cheung-fun/"],
    items:[[100,"g","Rice flour"],[50,"g","Wheat starch"],[350,"mL","Water"],[.25,"tsp","Fine salt"],[1,"tsp","Neutral oil, plus more for the steaming tray"],[150,"g","Cooked char siu, finely chopped"],[1,"","Scallion"],[2,"tbsp","Light soy sauce"],[2,"tsp","Sugar"],[3,"tbsp","Hot water, for sauce"]],
    steps:[
      "Whisk flour, starch, water, salt, and oil until smooth. Stir soy and sugar into the hot water until the sugar dissolves.",
      "Heat a shallow tray over a steamer. Brush it with a thin layer of oil and stir the batter well before ladling in just enough to cover the bottom. Sprinkle a narrow band of char siu and scallion across it.",
      "Cover and steam until the sheet is translucent, set, and the pork is steaming hot, about 2–3 minutes. Roll with an oiled scraper and repeat with the rest of the batter. Serve with sweet soy sauce."
    ],
    swap:"Use tapioca starch in place of wheat starch for a slightly springier roll.",
    store:"Refrigerate for up to 2 days and steam again until hot. Keep sauce separate."
  },
  {
    id:"braised-shank-beef-roll-pancake",name:"Braised Beef Shank Roll Pancake (牛肉捲餅)",origin:"Taiwanese and northern Chinese-style pancake rolls",cuisine:"Chinese-inspired",animal:"Beef",time:180,active:30,servings:4,pieces:4,
    desc:"Thin slices of spiced braised beef shank, cucumber, and scallions rolled in crisp scallion pancakes.",
    items:[[650,"g","Boneless beef shank or tendon-rich beef knuckle (niu jian)"],[700,"mL","Water, plus more as needed"],[4,"tbsp","Light soy sauce"],[1,"tbsp","Dark soy sauce"],[3,"tbsp","Shaoxing wine"],[20,"g","Ginger, sliced"],[2,"","Star anise pods"],[1,"","Small cinnamon stick"],[1,"tbsp","Rock sugar"],[4,"","Scallion pancakes"],[3,"tbsp","Hoisin sauce"],[1,"","Persian cucumber"],[3,"","Scallions"]],
    steps:[
      "Bring the beef, water, soy sauces, wine, ginger, spices, and sugar to a simmer. Skim the surface. Partially cover and cook gently for 2–2½ hours, adding water as needed, until a skewer meets little resistance.",
      "Cool the meat briefly in the broth. Chill for cleaner slices if time allows, then slice very thinly across the grain. Cut the cucumber and scallions into sticks.",
      "Crisp the pancakes in a skillet according to the package. Spread with a little hoisin, layer on thin beef slices, cucumber, and scallions, then roll tightly and cut across the middle."
    ],
    swap:"Ask for a tendon-rich beef shank or knuckle if you like the gelatinous texture. Brisket works for a softer roll.",
    store:"Chill beef in shallow containers with a little broth for up to 3–4 days. Assemble the rolls just before eating."
  },
  {
    id:"thai-tea-white-chocolate-cookies",name:"Thin Thai Tea White Chocolate Cookies",origin:"Mise home baking",cuisine:"Thai-inspired",animal:"Dessert",time:55,active:25,servings:8,pieces:16,
    desc:"Thin cookies with concentrated Thai tea, crisp edges, and white chocolate pieces.",
    items:[[115,"g","Unsalted butter"],[10,"g","Thai tea leaves or plain Thai tea mix"],[115,"g","Granulated sugar"],[35,"g","Light brown sugar"],[1,"","Large egg"],[138,"g","All-purpose flour"],[.5,"tsp","Baking soda"],[.5,"tsp","Fine salt"],[85,"g","White chocolate, chopped"]],
    steps:[
      "Melt butter with Thai tea over low heat. Steep 7–8 minutes, then strain finely and cool until lukewarm. Add enough melted plain butter to bring it back to 105 g if needed.",
      "Whisk in both sugars and the egg. Fold in flour, baking soda, salt, and chocolate. Chill the dough for 15 minutes.",
      "Scoop 16 small mounds onto lined sheets at least 3 inches apart and flatten lightly. Bake at 350°F / 175°C for 9–12 minutes until the edges color. Cool on the tray so they crisp."
    ],
    swap:"Use loose strong black tea when Thai tea is unavailable. Use unsweetened tea mix if possible.",
    store:"Keep completely cooled cookies airtight for up to 4 days."
  },
  {
    id:"earl-grey-black-sesame-thin-cookies",name:"Thin Earl Grey & Black Sesame Cookies",origin:"Mise home baking",cuisine:"East Asian-inspired",animal:"Dessert",time:45,active:20,servings:8,pieces:16,relatedCollection:"black-sesame",
    desc:"Thin, crisp cookies with bergamot-scented Earl Grey and toasted black sesame.",
    items:[[110,"g","Unsalted butter, melted"],[120,"g","Granulated sugar"],[25,"g","Light brown sugar"],[1,"","Large egg"],[4,"g","Earl Grey tea leaves, finely ground"],[25,"g","Toasted black sesame seeds"],[132,"g","All-purpose flour"],[.5,"tsp","Baking soda"],[.5,"tsp","Fine salt"]],
    steps:[
      "Rub the ground tea into the granulated sugar. Whisk in the butter, brown sugar, and egg. Grind half the sesame seeds and leave the rest whole.",
      "Fold in the sesame, flour, soda, and salt just until combined. Let stand for 10 minutes while the oven preheats to 350°F / 175°C.",
      "Scoop 16 small portions onto lined trays at least 3 inches apart and flatten lightly. Bake 9–12 minutes until the edges are golden, then cool on the tray until crisp."
    ],
    swap:"Use an Earl Grey tea bag opened and finely ground. Use all whole sesame seeds for a milder flavor.",
    store:"Store fully cooled cookies airtight for up to 4 days."
  }
].map(recipe => ({collection:"saved-recipes", ...recipe}));
