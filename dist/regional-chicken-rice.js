const chickenRiceStorage = "Cool rice and chicken promptly in shallow containers. Refrigerate within 2 hours and use within 3–4 days. Reheat leftovers to 165°F / 74°C.";

export const regionalChickenRice = [
  {
    id:"malaysian-ipoh-chicken-rice", name:"Malaysian Ipoh Chicken Rice", origin:"Ipoh, Malaysia", cuisine:"Malaysian", animal:"Chicken", collection:"chicken-rice", time:65, active:28, servings:4,
    desc:"Ipoh-style poached chicken and fragrant rice with a side of crunchy bean sprouts in soy and sesame dressing.",
    items:[[800,"g","Bone-in, skin-on chicken thighs"],[1.6,"L","Water"],[35,"g","Ginger"],[3,"","Scallions"],[2,"tsp","Salt, divided"],[300,"g","Jasmine rice"],[3,"cloves","Garlic"],[1,"tbsp","Rendered chicken fat or neutral oil"],[1,"","Pandan leaf (optional)"],[300,"g","Mung bean sprouts"],[2,"tbsp","Light soy sauce"],[2,"tsp","Toasted sesame oil"],[.25,"tsp","Ground white pepper"]],
    steps:[
      "Bring the water, half the sliced ginger, scallions, and 1 teaspoon salt to a simmer. Add the chicken and poach gently until the thickest piece reaches 165°F / 74°C, about 25–30 minutes. Transfer the chicken to a plate and strain the broth.",
      "Rinse and drain the rice. In chicken fat, sauté minced garlic and remaining ginger until fragrant. Stir in rice, 420 mL broth, remaining salt, and a tied pandan leaf if using. Cover and simmer on low for 15 minutes, then rest covered for 10 minutes. Remove the pandan.",
      "Cook bean sprouts in boiling water until hot throughout and still crisp, about 2 minutes. Drain thoroughly. Toss with half the soy and sesame oil and the white pepper.",
      "Slice the chicken. Spoon the remaining soy and sesame oil over it, then serve with the rice, sprouts, and a small bowl of hot broth."
    ],
    swap:"Pandan is optional. Serve with sambal if you like heat.", store:chickenRiceStorage
  },
  {
    id:"singapore-hainanese-chicken-rice", name:"Singaporean Hainanese Chicken Rice", origin:"Singapore", cuisine:"Singaporean", animal:"Chicken", collection:"chicken-rice", time:70, active:30, servings:4,
    desc:"Hawker-style poached chicken and chicken-fat rice with sharp lime-chile sauce, ginger-scallion oil, and dark soy.",
    items:[[800,"g","Bone-in, skin-on chicken thighs"],[1.6,"L","Water"],[55,"g","Ginger, divided"],[5,"","Scallions"],[2,"tsp","Salt, divided"],[300,"g","Jasmine rice"],[4,"cloves","Garlic"],[1,"tbsp","Rendered chicken fat or neutral oil"],[2,"tbsp","Neutral oil"],[2,"","Red Fresno chiles"],[1,"tbsp","Lime juice"],[1,"tsp","Sugar"],[2,"tbsp","Dark soy sauce, for serving"],[1,"","Cucumber"]],
    steps:[
      "Simmer the water with 25 g sliced ginger, two scallions, and half the salt. Add the chicken and poach gently until 165°F / 74°C at the thickest point, 25–30 minutes. Transfer to a plate and reserve the broth.",
      "Rinse and drain the rice. Sauté three minced garlic cloves and 10 g minced ginger in the chicken fat, then stir in the rice. Add 420 mL broth and a little salt. Cover and cook on low for about 15 minutes, then rest covered for 10 minutes.",
      "Blend the chiles with the remaining garlic, half the remaining ginger, lime juice, sugar, a pinch of salt, and a spoonful of broth. In a heatproof bowl combine the remaining minced ginger and scallions and a pinch of salt. Heat neutral oil until shimmering and carefully pour it over them.",
      "Slice the chicken. Serve it with rice, cucumber, hot broth, chile sauce, ginger-scallion oil, and a little dark soy on the side."
    ],
    swap:"Use mild red peppers for a gentler chile sauce. Add more lime or broth to taste.", store:chickenRiceStorage
  },
  {
    id:"thai-khao-man-gai", name:"Thai Chicken Rice (Khao Man Gai)", origin:"Thailand", cuisine:"Thai", animal:"Chicken", collection:"chicken-rice", time:65, active:27, servings:4,
    desc:"Soft poached chicken over garlic rice with cucumber and a punchy ginger, chile, and fermented soybean dipping sauce.",
    items:[[800,"g","Bone-in, skin-on chicken thighs"],[1.6,"L","Water"],[40,"g","Ginger, divided"],[4,"","Cilantro stems, plus leaves for serving"],[1,"tsp","Salt"],[300,"g","Jasmine rice"],[4,"cloves","Garlic"],[1,"tbsp","Rendered chicken fat or neutral oil"],[3,"tbsp","Thai fermented yellow soybean sauce (tao jiew)"],[1,"tbsp","Rice vinegar"],[2,"tsp","Sugar"],[2,"","Thai chiles, or to taste"],[1,"","Cucumber"]],
    steps:[
      "Bring the water to a simmer with salt, cilantro stems, and half the ginger. Poach the chicken gently until the thickest part reaches 165°F / 74°C, about 25–30 minutes. Lift out the chicken and reserve the broth.",
      "Rinse and drain the rice. Sauté three chopped garlic cloves in the chicken fat, then stir in the rice. Add 420 mL broth and bring to a simmer. Cover, cook on low for 15 minutes, then rest covered for 10 minutes.",
      "Finely mince the remaining garlic, ginger, and chiles. Stir in the soybean sauce, vinegar, sugar, and a spoonful of broth. Taste for a balance of salty, tangy, sweet, and spicy.",
      "Slice the chicken and serve over rice with cucumber, cilantro, the dipping sauce, and a bowl of hot broth."
    ],
    swap:"Use fewer chiles for a milder sauce. Tao jiew gives the sauce its characteristic fermented flavor.", store:chickenRiceStorage
  },
  {
    id:"vietnamese-hoi-an-chicken-rice", name:"Vietnamese Hoi An Chicken Rice (Cơm Gà Hội An)", origin:"Hội An, Vietnam", cuisine:"Vietnamese", animal:"Chicken", collection:"chicken-rice", time:65, active:30, servings:4,
    desc:"Golden turmeric rice topped with shredded poached chicken, quick-pickled onion, Vietnamese coriander, and lime.",
    items:[[800,"g","Bone-in, skin-on chicken thighs"],[1.6,"L","Water"],[25,"g","Ginger"],[1,"tsp","Salt"],[300,"g","Jasmine rice"],[2,"cloves","Garlic"],[1,"tbsp","Neutral oil"],[.5,"tsp","Ground turmeric"],[1,"","Small onion"],[2,"","Limes"],[1,"tsp","Sugar"],[1.5,"tbsp","Fish sauce"],[15,"g","Vietnamese coriander (rau răm)"],[1,"","Red chile (optional)"]],
    steps:[
      "Simmer the water with ginger and salt. Add the thighs and poach until the thickest part reaches 165°F / 74°C, about 25–30 minutes. Reserve the broth and shred the chicken once cool enough to handle.",
      "Rinse and drain the rice. Sauté minced garlic in oil, stir in turmeric for 10 seconds, and add the rice. Add 420 mL broth. Cover and cook on low for 15 minutes, then rest covered for 10 minutes.",
      "Thinly slice the onion and toss with the juice of one lime and sugar. Let sit 10 minutes. Toss the onion and its juices with shredded chicken, fish sauce, and torn rau răm.",
      "Spoon chicken and onion over the rice. Serve with the remaining lime, optional sliced chile, and hot broth."
    ],
    swap:"Use a mix of cilantro and mint if rau răm is unavailable.", store:chickenRiceStorage
  }
];

export const vietnameseFiveSpiceChicken = {
  id:"vietnamese-five-spice-chicken", name:"Vietnamese Five-Spice Chicken (Gà Ngũ Vị Hương)", origin:"Vietnam", cuisine:"Vietnamese", animal:"Chicken", collection:"saved-recipes", time:50, active:20, servings:4,
  image:"five-spice-chicken-breast",
  desc:"Fish sauce goes straight from the bottle into the marinade. Serve the grilled, roasted, or pan-fried chicken with a separately mixed nước chấm.",
  items:[[650,"g","Boneless chicken thighs or breasts"],[2,"tbsp","Undiluted fish sauce, for the marinade"],[1.5,"tsp","Five-spice powder"],[3,"cloves","Garlic, divided"],[1,"tbsp","Brown sugar"],[1,"tbsp","Neutral oil"],[2,"tbsp","Fish sauce, for dipping sauce"],[2,"tbsp","Fresh lime juice"],[2,"tbsp","Sugar, for dipping sauce"],[4,"tbsp","Warm water, for dipping sauce"],[1,"","Thai chile (optional)"]],
  steps:[
    "Whisk the undiluted marinade fish sauce with five-spice, two finely grated garlic cloves, and brown sugar. Coat the chicken and refrigerate for 20–30 minutes, or up to 4 hours.",
    "For nước chấm, dissolve the sugar in warm water. Add the separate fish sauce and lime juice, the remaining minced garlic, and sliced chile to taste. Keep this sauce away from raw chicken and its marinade.",
    "Let the excess marinade drip off. Lightly oil a flat griddle and cook over medium heat, turning once. Alternatively, grill over medium heat or roast at 425°F / 220°C. The chicken is cooked when the thickest piece reaches 165°F / 74°C.",
    "Rest 5 minutes, then slice and serve with rice, cucumber, and the nước chấm."
  ],
  swap:"Use a flat heavy skillet or cast-iron griddle for the best contact when pan-frying. Pound chicken breasts to an even thickness for even cooking.",
  store:chickenRiceStorage
};
