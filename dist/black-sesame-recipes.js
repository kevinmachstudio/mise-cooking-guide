const tangYuanVideo = "https://www.youtube.com/watch?v=oBgU093nt6g";
const milkVideo = "https://www.youtube.com/watch?v=POAchSzEPVw";
const brownButterVideo = "https://www.youtube.com/shorts/lNDVFIjxLIs";
const lisaLinVideo = "https://www.youtube.com/shorts/1DzHXM52tk4";
const soupVideo = "https://www.youtube.com/shorts/JLyy0S9YsQc";

export const blackSesameVideos = [
  ["Black sesame tang yuan in ginger broth · Pailin’s Kitchen",tangYuanVideo],
  ["Homemade black sesame milk · Top DIY",milkVideo],
  ["Black sesame tang yuan · Lisa Lin",lisaLinVideo],
  ["Chinese black sesame dessert soup · Jun & Tonic",soupVideo],
  ["Brown butter black sesame · The Art of Eating",brownButterVideo],
  ["Black sesame desserts in NYC · wellplayted", "https://www.youtube.com/shorts/NHXe7dxy8bc"],
  ["Saved black sesame video · title unavailable", "https://www.youtube.com/watch?v=p11S5xwObS4"]
];

export const blackSesameRecipes = [
  {
    id:"black-sesame-tang-yuan",name:"Black Sesame Tang Yuan (黑芝麻湯圓)",collection:"black-sesame",origin:"Chinese dessert",cuisine:"Chinese",animal:"Dessert",time:65,active:35,servings:4,pieces:12,
    desc:"Chewy glutinous rice balls with a sweet black sesame filling, served in hot ginger syrup.",
    source:["Pailin’s Kitchen","Black sesame tang yuan · video inspiration",tangYuanVideo],
    items:[[45,"g","Black sesame seeds"],[32,"g","Granulated sugar, for filling"],[35,"g","Unsalted butter, melted"],[150,"g","Glutinous rice flour"],[115,"mL","Warm water, for dough"],[700,"mL","Water, for ginger syrup"],[35,"g","Fresh ginger, sliced"],[50,"g","Rock sugar or light brown sugar"]],
    steps:[
      "Toast the sesame seeds in a dry skillet over medium-low heat until fragrant, about 3–4 minutes. Cool, then grind finely with the filling sugar. Mix in the butter, chill until firm, then roll into 12 small balls.",
      "Stir warm water into the glutinous rice flour a little at a time until the dough is supple and smooth. Cover the dough as you work. Divide into 12 pieces, flatten, enclose a filling ball in each, and pinch the edges shut.",
      "Simmer the ginger and rock sugar in the measured syrup water for 15 minutes. Meanwhile, bring a separate pot of water to a gentle boil.",
      "Lower in the rice balls. When they float, cook another 1–2 minutes to heat the filling. Lift out with a slotted spoon and serve with hot ginger syrup."
    ],
    swap:"Use coconut oil in the filling. Adjust the dough with drops of water if it cracks or a pinch of flour if sticky.",
    store:"Freeze uncooked balls on a tray, then bag them. Cook directly from frozen, with an extra minute or two after floating."
  },
  {
    id:"black-sesame-milk",name:"Homemade Black Sesame Milk",collection:"black-sesame",origin:"Sesame drink",cuisine:"East Asian-inspired",animal:"Drink",time:15,active:10,servings:2,
    desc:"A nutty black sesame drink blended with milk and lightly sweetened.",
    source:["Top DIY","Homemade black sesame milk · video inspiration",milkVideo],
    items:[[35,"g","Black sesame seeds"],[480,"mL","Milk or unsweetened soy milk"],[1,"tbsp","Maple syrup or sugar, to taste"],[.12,"tsp","Fine salt"]],
    steps:[
      "Toast the seeds gently in a dry skillet until fragrant. Cool slightly, then grind as finely as possible in a spice grinder.",
      "Blend the ground sesame, cold milk, sweetener, and salt until smooth. Strain through a fine sieve if you prefer a silkier drink.",
      "Serve cold, or warm gently in a saucepan while stirring. Taste and adjust the sweetness."
    ],
    swap:"Use 2 tablespoons of unsweetened black sesame paste instead of the seeds. Start with less sweetener if the milk is sweetened.",
    store:"Refrigerate leftovers for up to 2 days. Shake or whisk before serving."
  },
  {
    id:"black-sesame-dessert-soup",name:"Black Sesame Dessert Soup (芝麻糊)",collection:"black-sesame",origin:"Cantonese dessert",cuisine:"Cantonese",animal:"Dessert",time:25,active:15,servings:4,
    desc:"A warm, silky Cantonese dessert made with toasted black sesame, rice flour, and rock sugar.",
    source:["Jun & Tonic","Chinese black sesame soup · video inspiration",soupVideo],
    items:[[90,"g","Black sesame seeds"],[25,"g","Glutinous rice flour"],[650,"mL","Water"],[55,"g","Rock sugar or granulated sugar"],[.12,"tsp","Fine salt"]],
    steps:[
      "Toast the sesame seeds gently in a dry pan until fragrant. Cool. Separately toast the rice flour over low heat for 2–3 minutes, stirring so it does not brown.",
      "Blend the sesame seeds with about two-thirds of the water until very fine. Pass through a fine sieve if desired. Whisk the rice flour into the remaining cold water.",
      "Bring the sesame mixture, sugar, and salt to a gentle simmer. Whisk in the rice flour slurry and simmer 4–6 minutes, whisking until glossy and thick enough to coat a spoon. Add water if you prefer it thinner."
    ],
    swap:"Use a little brown sugar for a caramel note, or serve the soup with cooked plain tang yuan.",
    store:"Cool and refrigerate for up to 3 days. Warm gently, whisking in a splash of water to loosen."
  },
  {
    id:"brown-butter-black-sesame-cookies",name:"Brown Butter Black Sesame Cookies",collection:"black-sesame",origin:"Mise home baking",cuisine:"East Asian-inspired",animal:"Dessert",time:65,active:25,servings:12,pieces:12,
    desc:"Chewy cookies with toasted black sesame and nutty brown butter.",
    source:["The Art of Eating","Brown butter black sesame · flavor inspiration",brownButterVideo],
    items:[[115,"g","Unsalted butter"],[30,"g","Black sesame seeds"],[105,"g","Light brown sugar"],[45,"g","Granulated sugar"],[1,"","Large egg"],[1,"tsp","Vanilla extract"],[150,"g","All-purpose flour"],[.5,"tsp","Baking soda"],[.5,"tsp","Fine salt"]],
    steps:[
      "Toast the sesame seeds until fragrant. Cool and finely grind about two-thirds. Brown the butter in a light-colored saucepan over medium heat, stirring until the milk solids turn amber. Transfer to a bowl and cool until warm.",
      "Whisk both sugars into the butter, followed by the egg and vanilla. Mix flour, ground sesame, baking soda, and salt. Fold into the wet mixture just until combined. Add the remaining whole seeds and refrigerate for 25 minutes.",
      "Heat the oven to 350°F / 175°C. Scoop 12 balls onto parchment-lined trays with space between them. Bake for 10–12 minutes, until the edges are set. Rest on the baking tray for 5 minutes before moving to a rack."
    ],
    swap:"Use a blend of black and white sesame. For a stronger sesame flavor, use finely ground freshly toasted seeds.",
    store:"Keep airtight at room temperature for up to 4 days. Freeze dough balls if baking later."
  }
];
