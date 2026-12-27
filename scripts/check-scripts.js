// Fails if any inline or local script in the site has a syntax error.
const fs = require("fs");
const { Script } = require("vm");

const files = [".", "templates", "scripts"].flatMap((dir) =>
  fs.readdirSync(dir).filter((f) => /\.(html|js)$/.test(f)).map((f) => `${dir}/${f}`));
let checked = 0;
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const scripts = file.endsWith(".js") ? [text] : [...text.matchAll(/<script>([\s\S]*?)<\/script\b[^>]*>/gi)].map((m) => m[1]);
  for (const code of scripts) new Script(code, { filename: file });
  checked += scripts.length;
}
if (!checked) throw new Error("no scripts found");
console.log(`${checked} scripts parse`);
