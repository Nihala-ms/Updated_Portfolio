// Run after apply-space.mjs:  node apply-space-2.mjs
import { readFileSync, writeFileSync } from "node:fs";
const file = "src/App.jsx";
const original = readFileSync(file, "utf8");
let code = original;
function change(name, done, find, replace) {
  if (done.test(code)) return console.log(`${name}: already done`);
  const count = (code.match(new RegExp(find.source, "g")) || []).length;
  if (count !== 1) { console.error(`${name}: expected 1 match, found ${count}. Nothing was changed.`); process.exit(1); }
  code = code.replace(find, replace);
  console.log(`${name}: ok`);
}
change("1 import", /SpaceBackdrop, Orbit, Letters/, /import \{ SpaceBackdrop, Orbit \} from "\.\/SpaceFx";/,
  `import { SpaceBackdrop, Orbit, Letters } from "./SpaceFx";`);
change("2 title", /<Letters text=/, />Hi, I'm Nihala\.<\/motion\.h1>/,
  `><Letters text="Hi, I'm Nihala." /></motion.h1>`);
if (code !== original) {
  writeFileSync("src/App.backup2.jsx.txt", original);
  writeFileSync(file, code);
  console.log("App.jsx updated. Old copy: src/App.backup2.jsx.txt");
}