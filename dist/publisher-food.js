// The original amounts are kept for the cooking view. A separate projection
// gives the planner scalable quantities without losing ranges or optional items.
const fractions = {"½":1/2,"⅓":1/3,"⅔":2/3,"¼":1/4,"¾":3/4,"⅕":1/5,"⅖":2/5,"⅗":3/5,"⅘":4/5,"⅙":1/6,"⅚":5/6,"⅛":1/8,"⅜":3/8,"⅝":5/8,"⅞":7/8};
const numberPattern = /^(?:(\d+)[ -])?(\d+)\s*\/\s*(\d+)|^(\d*)\s*([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])|^(\d*\.\d+|\d+)/;
function amount(s) {
  const m = s.match(numberPattern);
  if (!m) return;
  const value = m[6] ? Number(m[6]) : m[5] ? Number(m[4])+fractions[m[5]] : Number(m[1]||0)+Number(m[2])/Number(m[3]);
  if (value>0 && Number.isFinite(value)) return [value,s.slice(m[0].length).trim()];
}

const units = {
  g:"g gram grams gr gm gms", kg:"kg kilogram kilograms kgs",mL:"ml milliliter milliliters millilitre millilitres",L:"l liter liters litre litres",
  lb:"lb lbs pound pounds", oz:"oz ounce ounces", tsp:"tsp tsps ts teaspoon teaspoons", tbsp:"tbsp tbs tbsps tablespoon tablespoons tbl",
  cup:"cups cup c", clove:"cloves clove", stalk:"stalk stalks", sprig:"sprig sprigs", inch:"inches inch", cm:"cm centimeters",
  slice:"slice slices", pinch:"pinches pinch", bunch:"bunch bunches", head:"heads head", stick:"sticks stick", sheet:"sheet sheets",
  piece:"pieces piece pcs pc", pack:"pkg package packages packet packets pack packs", can:"can cans", block:"block blocks", pod:"pod pods",
  handful:"handful handfuls", bag:"bag bags", strip:"strips strip", dash:"dash dashes", pint:"pint pints", quart:"quart quarts"
};
const unitMap = new Map(Object.entries(units).flatMap(([u,terms])=>terms.split(" ").map(word=>[word,u])));
function takeUnit(rest) {
  const m=rest.match(/^(rice cups?|fluid ounces?|fl oz|[a-z]+)\.?(?:\s+|$)/i);
  if (!m) return ["",rest];
  const word=m[1].toLowerCase();
  const unit=word.startsWith("rice cup") ? "rice cup" : /^(fluid|fl oz)/.test(word) ? "fl oz" : unitMap.get(word);
  return unit && rest.length>m[0].length ? [unit,rest.slice(m[0].length)] : ["",rest];
}

function labelOf(s) {
  const core=s.replace(/\b(skin-on|bone-in|boneless|headless|peeled|trimmed|large|lean|high quality|thin|fresh|fatty|raw|cooked|toasted),\s+/gi,"$1 ").replace(/\([^()]*\)/g," ").replace(/\([^()]*\)/g," ")
    .replace(/\s+/g," ").split(/[,;]|\s+[–—]\s+/)[0].trim()
    .replace(/^(of |about |optional:? |or |a |an |to taste |[•*: ]+)/i,"")
    .replace(/^(?:peeled|grated|minced) (?:and |or )(?=grated |minced |chopped |washed |cleaned |squeezed |deveined )/i,"")
    .replace(/^(?:(?:finely |roughly |thinly |freshly |coarsely )?(?:chopped|crushed|sliced|diced|minced|grated|peeled|washed|cleaned|squeezed|deveined|rinsed|trimmed|shredded|drained|beaten|sifted) )+/i,"")
    .replace(/^(?:and |or )(?=toasted |unpeeled |flaked |torn |cleaned )/i,"")
    .replace(/\s+(?:optional|as needed|to taste|or to taste|for (?:cooking|garnish|frying|serving|dipping)|to fry|cut into\b|blanched and washed\b|plus more).*$/i,"")
    .replace(/\s+(?:see how to .*|\bfor greasing.*|\bin a small bowl.*|\btorn into.*|\bcut on a sharp.*|\bif using.*)$/i,"")
    .replace(/[ .:*]+$/,"").trim();
  const name=core || s.trim();
  return name.charAt(0).toUpperCase()+name.slice(1);
}

export function servingCount(yieldText) {
  const s=yieldText.toLowerCase().replace(/\b(one|two|three|four|five|six|seven|eight)\b/g,(_,word)=>String("zero one two three four five six seven eight".split(" ").indexOf(word)));
  const m=s.match(/^\s*(\d+)\s*$/) ?? s.match(/\bserves?\s*:?\s*(?:about\s+)?(\d+)/) ??
    s.match(/\b(\d+)(?:\s*(?:or|to|[–-])\s*\d+)?\s*(?:people|persons?|servings?|portions?)\b/);
  return m && Number(m[1])>0 ? Number(m[1]) : null;
}

// [quantity, unit, grocery label, upper end of range, optional]. Keep
// dimensions, "to taste" and other incomparable amounts out of numeric sums.
export function parseIngredient(raw, group="") {
  const optional=/\boptional\b/i.test(group+" "+raw) && !/optional (?:substitution|alternative)/i.test(raw);
  const plain=raw.trim().replace(/^[-•*]\s*/,"").replace(/^(?:(?:about|approx\.?|approximately|around|roughly|a|an)\s+)(?=[\d¼⅓⅔½¾⅛⅜⅝⅞])/i,"");
  const fallback=()=>[null,"",labelOf(plain),null,optional];
  const first=amount(plain.replace(/([0-9¼½¾⅓⅔⅛⅜⅝⅞])″/g,"$1 inch").replace(/^(\d+) plus ([¼½¾⅓⅔⅛⅜⅝⅞]) /,"$1$2 "));
  if (!first) return fallback();
  let [low,rest]=first, high=null;
  if (/^(?:[x×]\s*\d|%|-(?:inch|cm|spice|day|hour|minute)\b)/i.test(rest)) return fallback();
  rest=rest.replace(/^-\s*(?=(pound|ounce|lb|oz)\b)/i,"");
  const range=rest.match(/^(?:[-–—~]|to\b|or\b)\s*/i);
  if (range) {
    const next=amount(rest.slice(range[0].length));
    if (next && next[0]>=low) [high,rest]=next;
  }
  let unit;
  [unit,rest]=takeUnit(rest);
  // Some cards give an alternate weight ("½ cup or 100g light brown sugar").
  if (unit) rest=rest.replace(/^(?:or|\/)\s*[\d¼⅓⅔½¾⅛⅜⅝⅞./ ]+\s*(?:kg|g|grams?|ml|oz|ounces?)\s+/i,"");
  if (unit) rest=rest.replace(/^(?:or\s+)?[\d¼⅓⅔½¾⅛⅜⅝⅞./ ]+\s*(?:kg|g|grams?|ml|oz|ounces?|cups?|tbsps?|tsps?)\s+/i,"");
  if (unit && /^or [\d¼⅓⅔½¾⅛⅜⅝⅞]/i.test(rest)) rest=rest.replace(/^or [\d¼⅓⅔½¾⅛⅜⅝⅞./ ]+/i,"");
  if (!high && /^(?:plus|and|to|\+)\s+/i.test(rest)) {
    const range=/^to /i.test(rest);
    const next=amount(rest.replace(/^(?:plus|and|to|\+)\s+(?:an extra )?/i,""));
    if (next) {
      const upper=next[1].startsWith("to ") ? amount(next[1].slice(3)) : null;
      const [u,name]=takeUnit(upper?.[1] ?? next[1]);
      const ratios=unit==="oz" || unit==="lb" ? {oz:1,lb:16} : {quart:192,cup:48,tbsp:3,tsp:1};
      if (u===unit && range) {
        high=next[0];
        rest=name;
      } else if (ratios[unit] && ratios[u]) {
        const base=ratios[unit]*low;
        const alt=ratios[u]*next[0];
        low=range ? base : base+alt;
        high=range ? alt : upper ? base+upper[0]*ratios[u] : null;
        unit=ratios.oz ? "oz" : "tsp";
        rest=name;
      }
    }
    rest=rest.replace(/^plus (?:1 )?pinch of /i,"");
  }
  if (unit && /^about [\d.]+ (?:oz\.|liter) /i.test(rest)) rest=rest.replace(/^about [\d.]+ (?:oz\.|liter) /i,"");
  if (!rest || /^(?:[-–—]|per\b)/.test(rest)) return fallback();
  // A second number can describe the size or weight of each can or piece.
  if (/^[\d¼⅓⅔½¾]/.test(rest) && !/^\d+(?:\/\d+ shrimp|[- ]+\s*(?:inch|oz|ounce)|[x×]\d+)/i.test(rest)) return fallback();
  let label=labelOf(rest);
  if (unit==="clove" && /^garlic cloves?$/i.test(label)) label="Garlic";
  if (unit==="inch" && /^(piece (of )?)?((fresh )?ginger|galangal|dried kelp)$/i.test(label)) label=labelOf(label.replace(/^piece (of )?/i,""));
  if (/^garlic cloves?$/i.test(label)) { label="Garlic";unit ||= "clove"; }
  if (/^(small |medium |large )?(eggs?|egg whites?|egg yolks?)$/i.test(label)) {
    label=label.replace(/^(small |medium |large )/i,"");
    label=label[0].toUpperCase()+label.slice(1);
  }
  if (/^cloves? (?:of )?garlic$/i.test(label)) { label="Garlic"; unit="clove"; }
  return [low,unit,label,high,optional];
}

export function buildFood(card) {
  const [yieldText,groups]=card;
  const count=servingCount(yieldText);
  const items=groups.flatMap(([group,lines])=>lines.map(line=>parseIngredient(line,group)));
  return {yieldText,groups,items,servings:count ?? 1,batchOnly:!count};
}

export function batchLabel(r) {
  if (r.batchOnly) return r.yieldText ? "One batch · " + r.yieldText : "One batch";
  return /^\d+$/.test(r.yieldText) ? r.servings + (r.servings===1 ? " serving" : " servings") : r.yieldText;
}
