// One-off: dump the dictionaries object into messages/en.json + messages/fr.json.
// Run with: node scripts/extract-messages.mjs
import fs from "node:fs";

const { dictionaries } = await import("../content/dictionaries.ts");

fs.mkdirSync("messages", { recursive: true });
fs.writeFileSync("messages/en.json", JSON.stringify(dictionaries.en, null, 2));
fs.writeFileSync("messages/fr.json", JSON.stringify(dictionaries.fr, null, 2));
console.log(
  "en keys:",
  Object.keys(dictionaries.en).length,
  "fr keys:",
  Object.keys(dictionaries.fr).length,
);