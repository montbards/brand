// Generates dist/tokens.css (hex) and dist/tokens-hsl.css (space-separated HSL triplets, for shadcn-style sites).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const t = JSON.parse(readFileSync(new URL("../tokens.json", import.meta.url)));

function hexToHsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

const fonts = Object.entries(t.font).map(([k, v]) => `  --brand-font-${k}: ${v};`);
const head = "/* Montbards brand tokens. Generated from tokens.json: do not edit. */\n:root {\n";
const tail = `  --brand-radius: ${t.radius};\n}\n`;
const colours = (fn) => Object.entries(t.color).map(([k, v]) => `  --brand-${k}: ${fn(v)};`);

mkdirSync(new URL("../dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("../dist/tokens.css", import.meta.url), head + [...colours((v) => v.toLowerCase()), ...fonts].join("\n") + "\n" + tail);
writeFileSync(new URL("../dist/tokens-hsl.css", import.meta.url), head + [...colours(hexToHsl), ...fonts].join("\n") + "\n" + tail);
console.log("built dist/tokens.css and dist/tokens-hsl.css");
