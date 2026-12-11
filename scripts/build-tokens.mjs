// Génère src/tokens/tokens.css à partir de src/tokens/tokens.json.
import { readFileSync, writeFileSync } from "node:fs";

const source = new URL("../src/tokens/tokens.json", import.meta.url);
const target = new URL("../src/tokens/tokens.css", import.meta.url);

const tokens = JSON.parse(readFileSync(source, "utf8"));
const lines = [];
for (const [group, values] of Object.entries(tokens)) {
  if (group.startsWith("$")) continue;
  for (const [name, value] of Object.entries(values)) {
    lines.push(`  --${group}-${name}: ${value};`);
  }
}

const css = `/* Généré par \`npm run tokens\` depuis tokens.json. Ne pas modifier à la main. */\n:root {\n${lines.join("\n")}\n}\n`;
writeFileSync(target, css);
console.log(`${lines.length} tokens écrits dans src/tokens/tokens.css`);
