import { ingredientNames } from "./ingredient-names.js";

// Keep "Boneless, skinless chicken breasts" intact when discarding prep directions.
export function shoppingName(label) {
  return label.replace(/^(Bone-in|Boneless), /i, "$1 ").replace(/ \(about .* total\)$/, "").split(",")[0];
}

export function translations(label) {
  const key = shoppingName(label.split(" · ").at(-1)).split(" (")[0].toLowerCase();
  return ingredientNames.get(key);
}

export function cantonese(label) {
  return translations(label)?.slice(0, 2);
}

function listenButton(code, name, pronunciation) {
  const cantonese = code === "yue";
  const language = cantonese ? "Cantonese" : "Mandarin";
  const spelling = cantonese ? "Jyutping" : "Pinyin";
  return `<button type="button" class="listen ${cantonese ? "canto" : "mandarin"}"
    data-voice="${code}" aria-pressed="false" aria-label="Hear ${name} in ${language}, ${pronunciation}">
    <span class="voice-label">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8 M19 5a10 10 0 0 1 0 14"/>
      </svg>${language}
    </span>
    <b lang="${cantonese ? "yue-Hant-HK" : "zh-Hans-CN"}">${name}</b>
    <i lang="${cantonese ? "yue-Latn" : "zh-Latn-pinyin"}" title="${spelling}">${pronunciation}</i>
  </button>`;
}

export function reading(label) {
  const entry = translations(label);
  if (!entry) return "";
  const [hk, jyutping, cn, pinyin] = entry;
  return '<span class="pronunciations">' +
    listenButton("yue", hk, jyutping) + listenButton("cmn", cn, pinyin) + '</span>';
}

export function ingredientTerms(label) {
  const entry = translations(label);
  if (!entry) return label;
  const [hk, jyutping, cn, pinyin] = entry;
  const untoned = jyutping.replace(/[1-6]/g, "");
  return [label, hk, jyutping, untoned, untoned.replaceAll(" ", ""),
    cn, pinyin, pinyin.replaceAll(" ", "")].join(" ");
}
