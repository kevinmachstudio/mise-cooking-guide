import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dateKey, shiftDay, weekStart } from "../dist/local-date.js";
import { allRecipes, recipeIngredients as ingredients } from "../dist/recipe-catalog.js";
import { estimatedNutrition, summarizeMeals } from "../dist/meal-templates.js";
import { goalOf, inTime, saveStock, smartWeek, stockState, tonightIdeas } from "../dist/meal-ideas.js";
import { calendarWeek } from "../dist/today.js";
import { suggestedSeconds } from "../dist/cook-mode.js";
import { storedMeal } from "../dist/planner.js";
import { makeBackup, parseBackup } from "../dist/kitchen-data.js";

const index=new Map(allRecipes.map(r=>[r.id,r]));
const today=new Date(2027,0,4,23,55);
const dates=Array.from({length:7},(_,i)=>shiftDay(today,i));
const goal=goalOf((_,fallback)=>fallback);
assert.equal(goal,160);
assert.equal(dateKey(weekStart(dates[6])),"2027-01-04");
assert.equal(dateKey(shiftDay(new Date(2026,11,31),1)),"2027-01-01");
const manifest=JSON.parse(await readFile(new URL("../dist/manifest.webmanifest",import.meta.url)));
assert.equal(manifest.start_url,"./#today");

const settings={dates,index,ingredients,goal};
const plan=smartWeek(settings);
assert.equal(plan.length,7);
for (const day of plan) {
  const totals=summarizeMeals(Object.values(day),index);
  assert.equal(totals.known,3);
  assert.ok(totals.protein>=goal && totals.protein<goal+5);
  assert.notEqual(day.lunch.id,day.dinner.id);
  assert.ok(Object.values(day).every(m=>storedMeal(m)));
}
assert.ok(new Set(plan.map(d=>d.dinner.id)).size>=5);
assert.notDeepEqual(plan,smartWeek({...settings,seed:1}));
const skip=plan[0].dinner.id;
const rated=smartWeek({...settings,ratings:{[skip]:{again:"no"}}});
assert.ok(rated.every(day=>Object.values(day).every(m=>m.id!==skip)));

const dinner="2027-01-04|dinner";
const reserved={id:"joc-chawanmushi",servings:2};
const locked=smartWeek({...settings,locked:{[dinner]:reserved}})[0];
assert.deepEqual(locked.dinner,reserved);
const partial=summarizeMeals(Object.values(locked),index);
assert.equal(partial.known,2);
assert.ok(partial.protein>=goal*2/3 && partial.protein<goal-30);
const leftovers={id:reserved.id,servings:.75,leftoverOf:dinner};
const schedule={[dinner]:reserved,"2027-01-05|lunch":leftovers,"2027-01-04|lunch":null};
const week=calendarWeek(today,schedule,[index.get("teriyaki-chicken")],index);
assert.equal(week.size,2);
assert.equal(week.get(dinner).batch,2.75);
assert.equal(week.get(dinner).servings,2);
assert.equal(week.get("2027-01-05|lunch").leftoverOf,dinner);

const stock=saveStock("Salmon, rice, eggs",true,{salmon:"2027-01-03",eggs:"2027-01-07",pork:"2027-01-04"});
assert.ok(!stock.dates.pork);
assert.equal(stockState(stock,today).usable,"eggs, rice");
assert.deepEqual(stockState(stock,today).urgent.map(i=>i.name),["eggs"]);
assert.equal(stockState(stock,dates[3]).urgent.length,1);
assert.equal(stockState(stock,dates[4]).urgent.length,0);
const query={recipes:allRecipes,ingredients,stock,planned:[index.get("teriyaki-chicken")],limit:30,today};
const soon=tonightIdeas({...query,mode:"soon"});
assert.ok(soon.length && soon.every(m=>m.recipe.time<=30 && m.use.some(n=>/egg/i.test(n))));
assert.equal(tonightIdeas({...query,today:dates[4],mode:"soon"}).length,0);
const reuse=tonightIdeas({...query,mode:"reuse"});
assert.ok(reuse.length && reuse.every(m=>m.recipe.id!=="teriyaki-chicken" && m.reuse.length));
assert.ok(reuse.every(m=>!m.hit?.have.some(n=>/salmon|mirin/i.test(n))));
const generic=saveStock("chicken",false,{chicken:dateKey(today)});
const match=tonightIdeas({...query,recipes:query.planned,stock:generic,mode:"soon"})[0];
assert.ok(match.possibleUse.length && match.hit.check.length && !match.hit.have.length);
for (const limit of [15,30,60]) {
  assert.ok(inTime({time:limit},limit));
  assert.ok(!inTime({time:limit+1},limit));
  assert.ok(!inTime({},limit));
}
assert.equal(suggestedSeconds("Cook for 3–5 minutes."),180);
assert.equal(suggestedSeconds("Rest for 1.5 hours."),5400);
assert.equal(suggestedSeconds("Stir for 10 seconds."),10);
assert.equal(suggestedSeconds("Use 2 tbsp of sauce."),0);

const data={
  inventory:stock,"protein-goal":goal,"meal-calendar":schedule,
  "prep-2027-01-04":{extra:["Wash greens"],done:["Wash greens"]},
  reviews:{[skip]:{taste:4,difficulty:"medium",minutes:25,again:"yes",mastered:true,date:"2027-01-04"}}
};
const keys=Object.keys(data);
const backup=makeBackup({length:keys.length,key:i=>"mise-"+keys[i],getItem:k=>JSON.stringify(data[k.slice(5)])});
const parse=object=>parseBackup(JSON.stringify(object),allRecipes,storedMeal);
assert.deepEqual(parse(backup),data);
for (const bad of [{"protein-goal":0},{reviews:{[skip]:{...data.reviews[skip],taste:8}}},
  {inventory:{...stock,dates:{eggs:"bad"}}},{"prep-2027-01-04":{done:[{}],extra:[]}}]) {
  assert.throws(()=>parse({...backup,data:bad}),/Invalid Mise backup/);
}
console.log(`Today, smart planning (${allRecipes.filter(estimatedNutrition).length} recipes with estimates), matches, timers and backup checks passed.`);
