// One-off exporter: writes each concept-preview cover from docs/covers.js to assets/covers/<repo>.svg
import fs from "fs";
globalThis.window = {};
eval(fs.readFileSync("docs/covers.js", "utf8"));
const src = fs.readFileSync("docs/covers.js", "utf8");
const names = [...src.matchAll(/^M\["([^"]+)"\]=/gm)].map(m => m[1]);
let n = 0;
for (const name of new Set(names)) {
  const s = window.CONCEPT(name);
  if (s) { fs.writeFileSync(`assets/covers/${name}.svg`, s.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')); n++; }
}
console.log(n, "covers");
