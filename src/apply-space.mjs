// Run from the folder that contains "src":  node apply-space.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const file = "src/App.jsx";
if (!existsSync("src/SpaceFx.jsx")) {
  console.error("src/SpaceFx.jsx not found. Add it first.");
  process.exit(1);
}
const original = readFileSync(file, "utf8");
const eol = original.includes("\r\n") ? "\r\n" : "\n";
let code = original;

function change(name, done, find, replace) {
  if (done.test(code)) return console.log(`${name}: already done`);
  const count = (code.match(new RegExp(find.source, "g")) || []).length;
  if (count !== 1) {
    console.error(`${name}: expected 1 match, found ${count}. Nothing was changed.`);
    process.exit(1);
  }
  code = code.replace(find, replace);
  console.log(`${name}: ok`);
}

change("1 import", /from "\.\/SpaceFx"/,
  /import PortfolioAssistant from "\.\/Twin";/,
  (m) => `${m}${eol}import { SpaceBackdrop, Orbit } from "./SpaceFx";`);

change("2 background", /<SpaceBackdrop \/>/,
  /([ \t]*)<div className="dots absolute inset-0" \/>/,
  (m, space) => `${m}${eol}${space}<SpaceBackdrop />`);

change("3 orbit", /<Orbit>/,
  /<HeroWork onPick=\{pickProject\} \/>/,
  (m) => `<Orbit>${m}</Orbit>`);

change("4 numbers", /fx-count grid/,
  /<div className="grid gap-5 md:grid-cols-2">(?=\s*\{featured\.map)/,
  () => `<div className="fx-count grid gap-5 md:grid-cols-2">`);

if (code !== original) {
  writeFileSync("src/App.backup.jsx.txt", original);
  writeFileSync(file, code);
  console.log("App.jsx updated. Old copy: src/App.backup.jsx.txt");
}