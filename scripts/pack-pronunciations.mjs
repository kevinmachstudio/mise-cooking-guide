// New recordings go in <directory>/{yue,cmn}/<pronunciation>.mp3.
// Reuse other recordings from the current index so no voice model is needed.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { ingredientNames } from "../dist/ingredient-names.js";

const folder = new URL("../dist/assets/pronunciation/", import.meta.url);
const manifest = new URL("index.json", folder);
const old = JSON.parse(readFileSync(manifest, "utf8"));
const index = { yue: {}, cmn: {} };
const previous = new Map();
const packs = new Map();

function recording(language, key) {
  const input = process.argv[2] && join(process.argv[2], language, key + ".mp3");
  if (input && existsSync(input)) return readFileSync(input);
  const range = old[language][key];
  if (!range) throw Error(`Supply ${language}/${key}.mp3`);
  const [name, start, end] = range;
  if (!previous.has(name)) previous.set(name, readFileSync(new URL(name, folder)));
  return previous.get(name).subarray(start, end);
}

for (const [language, column] of [["yue", 1], ["cmn", 3]]) {
  const keys = [...new Set(Array.from(ingredientNames.values(), row => row[column]))];
  for (let i = 0; i < keys.length; i += 32) {
    const group = keys.slice(i, i + 32);
    const clips = group.map(key => recording(language, key));
    const pack = Buffer.concat(clips);
    const file = createHash("sha256").update(pack).digest("hex").slice(0, 16) + ".bin";
    packs.set(file, pack);
    let pos = 0;
    for (const [j, clip] of clips.entries()) {
      if (clip.length <= 900 || (clip.readUInt16BE(0) & 0xffe0) !== 0xffe0) {
        throw Error(`Expected an MP3 without ID3 tags for ${group[j]}`);
      }
      index[language][group[j]] = [file, pos, pos + clip.length];
      pos += clip.length;
    }
  }
}

for (const [name, bytes] of packs) writeFileSync(new URL(name, folder), bytes);
writeFileSync(manifest, JSON.stringify(index));
const oldPacks = new Set(Object.values(old).flatMap(table => Object.values(table).map(([name]) => name)));
for (const name of oldPacks) {
  if (!packs.has(name) && /^[a-f0-9]{16}\.bin$/.test(name)) unlinkSync(new URL(name, folder));
}
console.log(`Packed ${packs.size} audio files.`);
