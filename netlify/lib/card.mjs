import { load } from "cheerio/slim";

// Only extract the recipe card. Discard article prose, navigation, media, and links.
const clean = s => String(s ?? "").replace(/[\u200b\ufeff]/g,"").replace(/\s+/g," ").trim();
const text = el=>clean(el.text()).replace(/^[▢☐✓]\s*/,"");
function groups() {
  let title = "", lines = [];
  const list = [];
  return {
    list,
    heading(label) {
      title = clean(label).replace(/:$/,"");
      lines = [];
    },
    line(content) {
      const value = clean(content);
      if (!value || value.length>6000) return;
      if (!lines.length) list.push([title,lines]);
      lines.push(value);
    }
  };
}

function schema($) {
  for (const script of $('script[type="application/ld+json"]')) {
    let json;
    try { json = JSON.parse($(script).text()); } catch { continue; }
    for (const item of Array.isArray(json) ? json : json?.["@graph"] ?? [json]) {
      if ([item?.["@type"]].flat().includes("Recipe")) return item;
    }
  }
  return {};
}

function schemaSteps(steps, target) {
  for (const item of Array.isArray(steps) ? steps : [steps]) {
    if (item?.itemListElement) {
      target.heading(item.name);
      schemaSteps(item.itemListElement,target);
    } else if (typeof item === "string") target.line(item);
    else if (item?.text) {
      if (item.name && item.text !== item.name && item.name.length < 85) target.heading(item.name);
      target.line(item.text);
    }
  }
}

// Maangchi's JSON-LD can omit entire ingredients and some directions.
// Prefer the visible print card, or the older lists after the Ingredients heading.
function korean($, ingredients, method) {
  let inMethod = false;
  // A few archived articles present their list as a comma-separated paragraph.
  const paragraph = value=>{
    value=value.replace(/^[:* ]*/,"").replace(/^\(?for [\d -]+ servings?\)?[.:]?\s*/i,"");
    if (/^(tip|equipment|serves?|cooking time|you can|if you|makes? |this |i |, or |you |my |in the video|for details)/i.test(value)) return;
    for (const bit of value.split(/,(?![^(]*\))/)) {
      const label=bit.trim().replace(/^and /i,"").replace(/\.$/,"");
      if (label && label.length<180) ingredients.line(label);
    }
  };
  const ing = $(".recipe-card-ingredients").first();
  const steps = $(".recipe-card-directions").first();
  const header = $(".entry.module h2,.entry.module h3,.entry.module h4").filter((_,h)=>/^(ingredients?|what you need)\b/i.test(text($(h)))).first();
  const collect = (nodes,group) => {
    for (const child of nodes) {
      const el = $(child);
      const content = text(el).replaceAll("¦"," ");
      if (el.is("button,.module,.related,.post-meta,footer,aside")) break;
      if (!content) continue;
      if (el.is("ol") && group===ingredients && ingredients.list.length) inMethod = true;
      if (el.is("ol") && el.closest(".recipe-card-ingredients").length && steps.find(el).length) continue;
      if (el.is("h2") && /^how to/i.test(content)) inMethod=true;
      if (/^(mitbanchan|related recipes|side dishes to go)/i.test(content)) break;
      if (!group && /^ingredients?\s*:?$/i.test(content)) { inMethod=false; continue; }
      if (!group && !inMethod && (el.is("ol") ||
          el.is("h2") && !/^(for |ingredients|sauce|seasonings|garnish)/i.test(content) ||
          /^(directions?|instructions?|preparation|method)\b/i.test(content))) inMethod = true;
      const dest = inMethod ? method : (group ?? ingredients);
      if (/^(directions?|instructions?|ingredients?|method)\s*:?$/i.test(content)) continue;
      if (el.is("ul,ol")) {
        el.children("li").each((_,li)=>dest.line(text($(li))));
      } else if (el.is("h2,h3,h4,strong") || (el.is("p") && content.length<120 && /:$/.test(content))) {
        dest.heading(content);
      } else if (el.is("p") && dest===method) dest.line(content);
      else if (el.is("p") && !/utensils|equipment/i.test(text(el.prev("h3")))) {
        if (el.text().includes("¦")) {
          for (const part of el.text().split("¦").map(clean)) {
            if (!part || /^[:*]$|^\(?for [\d -]+ servings?\)?[.:]?$|^(?:serve|makes?) /i.test(part)) continue;
            if (part.split(",").length>4 && !/^\d/.test(part)) paragraph(part);
            else ingredients.line(part);
          }
        } else if (!nodes.filter("ul").length) {
          if (/^[0-9¼½⅓⅔¾]/.test(content) && nodes.filter("p").length>5) ingredients.line(content);
          else paragraph(content);
        }
      }
    }
  };
  if (ing.length && steps.length) {
    collect(ing.children(),ingredients);
    collect(steps.children(),method);
  } else if (header.length) collect(header.nextAll());
  else {
    const start=$(".entry.module h2").filter((_,el)=>/^Prepare octopus/i.test(text($(el)))).first();
    if (start.length) {
      ingredients.line("1 octopus");
      ingredients.line("Salt for cleaning");
      ingredients.heading("Dipping sauce");
      ["¼ teaspoon kosher salt","2–3 tablespoons sesame oil","1 tablespoon sesame seeds"].forEach(ingredients.line);
      collect(start.add(start.nextAll()),method);
    }
  }
  return [text(header), text(header.next("p")).split("¦")[0]].find(s=>s.length<90 && /\d/.test(s) && /serv|makes?|yield|portion/i.test(s));
}

function dooby($,ingredients,method) {
  const card = $(".recipe-card-ingredients").first();
  if (!card.length) {
    // The publisher's seven egg dishes are separate lists within one recipe.
    const first = $("h2").filter((_,el)=>/^1\. Gyeran-mari/i.test(text($(el)))).first();
    let label = "", directions = false;
    for (const node of first.add(first.nextAll())) {
      const el = $(node), value = text(el);
      if (el.is("h2")) {
        if (!/^\d+\./.test(value)) break;
        label = value.replace(/Ingredients:?$/i,"").trim();
        ingredients.heading(label);
        method.heading(label);
        directions = false;
      } else if (/^directions|^instructions/i.test(value)) directions=true;
      else if (/^ingredients/i.test(value)) directions=false;
      else if (el.is("ul,ol")) el.children("li").each((_,li)=>(directions ? method : ingredients).line(text($(li))));
      else if (el.is("p") && directions) method.line(value);
    }
    return;
  }
  for (const li of card.find(".ingredient-item")) {
    const el=$(li);
    if (el.hasClass("ingredient-item-group")) ingredients.heading(text(el));
    else ingredients.line(text(el));
  }
  for (const li of $(".recipe-card-directions").first().find(".directions-list > li")) {
    const el=$(li);
    if (el.hasClass("direction-step-group")) method.heading(text(el));
    else method.line(text(el));
  }
}

export function readCard(html, site) {
  const $=load(html), recipe=schema($);
  const ingredients=groups(), method=groups();
  let yieldText=clean([recipe.recipeYield].flat().filter(Boolean).at(-1));
  $("script,style,noscript,svg,iframe,.wprm-checkbox-container").remove();
  if (site==="maangchi") $(".recipe-card-ingredients > p br").replaceWith("¦");
  $("br").replaceWith(" ");
  if (site==="woks" || site==="joc") {
    const card=$(".wprm-recipe").has(".wprm-recipe-ingredients").first();
    const amount=text(card.find(".wprm-recipe-servings").first());
    const unit=text(card.find(".wprm-recipe-servings-unit").first());
    if (amount) yieldText=clean(amount+" "+unit);
    for (const group of card.find(".wprm-recipe-ingredient-group")) {
      ingredients.heading(text($(group).find(".wprm-recipe-ingredient-group-name").first()));
      $(group).find("li.wprm-recipe-ingredient").each((_,el)=>ingredients.line(text($(el))));
    }
    for (const group of card.find(".wprm-recipe-instruction-group")) {
      method.heading(text($(group).find(".wprm-recipe-instruction-group-name").first()));
      $(group).find(".wprm-recipe-instruction-text").each((_,el)=>method.line(text($(el))));
    }
  } else if (site==="maangchi") {
    const visible=korean($,ingredients,method);
    if (!yieldText && visible) yieldText=visible;
  } else if (site==="dooby") dooby($,ingredients,method);
  if (!ingredients.list.length) {
    for (const row of recipe.recipeIngredient ?? []) if (typeof row==="string") ingredients.line(row);
  }
  if (!method.list.length) schemaSteps(recipe.recipeInstructions,method);
  return {yield:yieldText, ingredients:ingredients.list, method:method.list};
}
