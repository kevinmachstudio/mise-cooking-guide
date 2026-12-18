export const mealGroups = [
  ["Taiwanese breakfast", ["braised-shank-beef-roll-pancake"]],
  ["Korean lunch", ["spicy-galbijjim"]],
  ["Vietnamese lunch", ["classic-beef-pho"]],
  ["Hong Kong lunch", ["#restaurants/dim-sum"]],
  ["Chinese dinner", ["cantonese-chicken-claypot", "sweet-sour-fish", "cantonese-ginger-scallion-fish"]],
  ["Japanese snack", ["matcha-hojicha"]],
];

export const mealSources = {
  "braised-shank-beef-roll-pancake": ["Taiwanese beef rolls · The Woks of Life","https://thewoksoflife.com/taiwanese-beef-rolls/"],
  "spicy-galbijjim": ["Galbi-jjim · Maangchi","https://www.maangchi.com/recipe/galbi-jjim"],
  "cantonese-ginger-scallion-fish": ["Cantonese steamed fish · The Woks of Life","https://thewoksoflife.com/cantonese-steamed-fish/"],
  "full-english-breakfast": ["Full English breakfast · I Am a Food Blog","https://iamafoodblog.com/a-breakdown-of-the-full-english-breakfast/"],
  "sweet-and-sour-pork": ["Sweet and sour pork · Made With Lau","https://www.madewithlau.com/recipes/sweet-sour-pork"],
  "hong-kong-borscht": ["Hong Kong–style borscht · Smelly Lunchbox","https://smellylunchbox.com/hong-kong-style-borscht/"],
  "egg-foo-young": ["Egg foo young · RecipeTin Eats","https://www.recipetineats.com/egg-foo-young/"],
  "bento-box": ["Bento menus · Chopstick Chronicles","https://www.chopstickchronicles.com/bento-menu-recipes/"],
};

export const mealVideos = {
  "clear-stewed-beef-ribs": {id:"dBoCP6c7Tdo",title:"清炖牛肋条 · 大鹏教做菜",short:true},
  "salt-pepper-squid": {id:"d-HURxK8cso",title:"椒鹽中卷 · 詹姆士"},
  "taiwanese-lu-rou-fan": {id:"A5hH75aNWfY",title:"Lu Rou Fan · Derek Chen",short:true},
  "crispy-potatoes": {id:"mL5sI5lVukY",title:"One-pan crispy potatoes · Ahmad Noori",short:true},
  "stir-fried-chicken-breast": {id:"hq7gaGrbRx4",title:"Stir-fried Chicken Breast · 清炒鸡胸肉"},
  "parmesan-garlic-potato-sticks": {id:"_CUVTs6x3J0",title:"Parmesan garlic potato sticks",short:true},
  "panda-orange-chicken": {id:"59cw5cYHeiU",title:"Orange chicken"},
  "jambalaya": {id:"W-lIeAcGkbg",title:"Jambalaya"},
  "dan-bing": {id:"mNmvvfhrZ70",title:"Dan bing",short:true},
  "classic-beef-pho": {id:"6FAUmCnoinI",title:"Phở · saved cooking video"},
  "chicken-tenders": {id:"FAae20DMp8E",title:"Chicken tenders · saved cooking video"},
  "chicken-katsu-curry": {id:"-Ksv82YLW-A",title:"Chicken katsu curry · saved cooking video"},
  "pan-fried-dumplings": {id:"Ep_o4uG74ZM",title:"Pan-fried dumplings · saved cooking video",short:true},
};

export const mealPicks = [
  {
    id:"classic-beef-pho", name:"Vietnamese Beef Phở", origin:"Vietnam", cuisine:"Vietnamese", animal:"Beef", time:240, active:30, servings:4,
    desc:"Rice noodles in a clear, fragrant beef broth with herbs and lime. Add short ribs, flank, tendon, or tripe for a combination bowl.",
    items:[[1.2,"kg","Beef soup bones"],[400,"g","Beef brisket"],[350,"g","Bone-in beef short ribs (optional)"],[200,"g","Cleaned beef tendon (optional)"],[150,"g","Cooked beef tripe (optional)"],[150,"g","Beef flank steak, thinly sliced across the grain (optional)"],[3,"L","Water, plus more as needed"],[1,"","Yellow onion"],[50,"g","Ginger"],[3,"","Star anise pods"],[1,"","Cinnamon stick"],[4,"","Whole cloves"],[2,"tbsp","Fish sauce, to taste"],[300,"g","Dried flat rice noodles"],[100,"g","Bean sprouts"],[4,"","Green onions (scallions)"],[.25,"cup","Chopped cilantro"],[1,"","Lime"]],
    steps:[
      "Blanch the bones and optional short ribs and tendon for 8 minutes, then drain and rinse. Char halved onion and ginger in a dry pan. Briefly toast the star anise, cinnamon, and cloves.",
      "Add the bones, brisket, onion, ginger, and any short ribs or tendon to fresh water. Simmer gently and skim as needed. Remove the brisket and short ribs when fork-tender, about 1½–2½ hours. Remove the tendon when soft and easy to pierce, about 2½–4 hours. Simmer the bones for 3–4 hours total, adding the spices for the final 45 minutes.",
      "Strain the broth, season with fish sauce, and bring it back to a simmer. Cook the rice noodles separately according to the package. Warm the cooked tripe in the broth. If using flank, simmer the thin slices separately in a ladleful of broth until cooked through.",
      "Divide the noodles among bowls and add sliced brisket and any optional meats. Ladle over the hot broth. Finish with bean sprouts, sliced green onions, cilantro, and lime wedges."
    ]
  },
  {
    id:"hong-kong-borscht", name:"Hong Kong–Style Borscht (羅宋湯)", origin:"Hong Kong café cooking", cuisine:"Hong Kong", animal:"Beef", time:110, active:25, servings:4,
    desc:"Tomato and cabbage soup with tender beef and root vegetables.",
    items:[[450,"g","Beef chuck, cubed"],[1,"tbsp","Neutral oil"],[1,"","Onion"],[2,"","Carrots"],[1,"","Potato"],[300,"g","Green cabbage"],[400,"g","Crushed tomatoes"],[1.2,"L","Beef stock"],[2,"tbsp","Tomato paste"],[1,"tbsp","Rice vinegar, to taste"]],
    steps:["Brown the beef in oil. Add chopped onion and tomato paste and cook for 2 minutes.","Add crushed tomatoes and stock. Simmer covered until the beef is nearly tender, about 60 minutes.","Add chopped carrots, potato and cabbage. Simmer until tender, about 25 minutes. Season with vinegar, salt and pepper."]
  },
  {
    id:"sweet-sour-fish", name:"Cantonese Sweet and Sour Fish", origin:"Cantonese home cooking", cuisine:"Cantonese", animal:"Fish", time:35, active:25, servings:3,
    desc:"Crisp fish pieces in a tangy sauce with peppers and pineapple.",
    items:[[450,"g","Firm white fish"],[60,"g","Cornstarch, divided"],[120,"mL","Neutral oil"],[1,"","Bell pepper"],[120,"g","Pineapple chunks"],[3,"tbsp","Rice vinegar"],[2,"tbsp","Ketchup"],[2,"tbsp","Sugar"],[1,"tsp","Light soy sauce"],[60,"mL","Water"]],
    steps:["Pat the fish dry, cut into pieces and coat with cornstarch, reserving 1 teaspoon for the sauce. Shallow-fry until crisp and 145°F / 63°C in the center. Drain on a rack.","Sauté chopped pepper and pineapple. Stir in vinegar, ketchup, sugar and soy. Mix the reserved starch into the water, add and simmer until glossy.","Spoon the sauce over the fish just before serving."]
  },
  {
    id:"egg-foo-young", name:"Egg Foo Young", origin:"Chinese-American cooking", cuisine:"Chinese-American", animal:"Eggs", time:25, active:20, servings:2,
    desc:"Fluffy bean sprout omelets with a light brown gravy.",
    items:[[4,"","Eggs"],[100,"g","Bean sprouts"],[2,"","Scallions"],[70,"g","Sliced mushrooms"],[2,"tbsp","Oil"],[180,"mL","Chicken stock"],[1,"tbsp","Light soy sauce"],[2,"tsp","Cornstarch"]],
    steps:["Sauté the mushrooms and sprouts until hot and tender. Let them cool slightly, then fold them into beaten eggs with sliced scallions.","Pan-fry small portions in oil until both sides are browned and the egg is fully set.","Whisk cold stock with soy and cornstarch. Bring to a simmer while stirring and cook until glossy. Spoon over the omelets."]
  },
  {
    id:"chicken-tenders", name:"Crispy Chicken Tenders", origin:"Home cooking", cuisine:"American", animal:"Chicken", time:30, active:20, servings:4,
    desc:"Panko-crusted chicken strips, baked until crisp.",
    items:[[500,"g","Chicken tenderloins"],[55,"g","Flour"],[2,"","Eggs"],[100,"g","Panko"],[1,"tsp","Paprika"],[1,"tbsp","Neutral oil"],[.5,"tsp","Salt"]],
    steps:["Heat oven to 425°F / 220°C. Toss panko with oil, paprika and salt. Set up separate dishes of flour, beaten eggs and seasoned panko.","Dip chicken in flour, egg and panko in that order. Arrange on a greased rack over a sheet pan.","Bake about 15–20 minutes, until golden and 165°F / 74°C inside. Serve with your favorite dip."]
  },
  {
    id:"chicken-katsu-curry", name:"Japanese Chicken Katsu Curry", origin:"Japan", cuisine:"Japanese", animal:"Chicken", time:45, active:25, servings:3,
    desc:"Panko-crusted chicken cutlet with Japanese curry over rice.",
    items:[[450,"g","Boneless chicken breast"],[50,"g","Flour"],[1,"","Egg"],[100,"g","Panko"],[150,"mL","Neutral oil for frying"],[1,"","Onion"],[1,"","Carrot"],[1,"","Potato"],[500,"mL","Water"],[60,"g","Japanese curry roux, or to package directions"],[450,"g","Cooked short-grain rice"]],
    steps:["Sauté chopped vegetables in a little oil. Add water and simmer until tender. Turn off the heat and dissolve the curry roux, then simmer until thickened.","Pound chicken to an even thickness. Coat it in flour, beaten egg and panko. Shallow-fry at about 350°F / 177°C until golden and 165°F / 74°C in the center.","Slice the cutlet and serve over rice with curry poured alongside."]
  },
  {
    id:"bento-box", name:"Japanese Salmon Bento Box", origin:"Japan", cuisine:"Japanese", animal:"Fish", time:30, active:15, servings:2,
    desc:"A packable lunch with salmon, rice, broccoli and pickles.",
    items:[[250,"g","Salmon fillets"],[320,"g","Cooked short-grain rice"],[160,"g","Broccoli"],[60,"g","Japanese pickles"],[1,"tsp","Sesame seeds"],[.5,"tsp","Salt"]],
    steps:["Lightly salt the salmon and bake at 400°F / 205°C until it reaches 145°F / 63°C. Steam the broccoli until tender-crisp.","Divide rice, salmon, broccoli and drained pickles into separate compartments. Finish the rice with sesame seeds.","Refrigerate promptly in shallow containers. Pack chilled in an insulated bag with ice packs if it will be away from the fridge."]
  },
  {
    id:"pan-fried-dumplings", name:"Pan-Fried Dumplings (Potstickers)", origin:"Chinese home cooking", cuisine:"Chinese", animal:"Pork", time:15, active:8, servings:2,
    desc:"A skillet method for crisp-bottomed frozen potstickers.",
    items:[[12,"","Frozen potstickers"],[1,"tbsp","Neutral oil"],[80,"mL","Water"],[1,"tbsp","Soy sauce"],[1,"tbsp","Black vinegar"]],
    steps:["Heat oil in a lidded skillet. Add frozen dumplings flat-side down and cook until the bottoms start to color.","Add water carefully and cover immediately. Steam according to the package until cooked through, adding a little water if the pan dries too soon.","Uncover and let excess water evaporate. Continue cooking until the bottoms are crisp. Serve with soy sauce mixed with black vinegar."]
  },
  {
    id:"matcha-hojicha", name:"Japanese Matcha or Hojicha", origin:"Japan", cuisine:"Japanese", animal:"Tea", time:5, active:5, servings:1,
    desc:"Whisk green matcha or roasted hojicha powder for a tea break.",
    items:[[2,"g","Matcha or hojicha powder"],[65,"mL","Hot water"],[120,"mL","Milk (optional)"]],
    steps:["Sift the powder into a bowl. Add water around 160–175°F / 71–79°C for matcha or 175–185°F / 79–85°C for hojicha.","Whisk briskly until smooth. Drink as tea or pour over warm or iced milk for a latte."]
  }
].map(recipe => ({collection:"meal-picks", ...recipe}));
