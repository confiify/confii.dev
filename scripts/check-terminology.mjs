import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const roots = ["docs", "blog", "src/pages"];
const violations = [];
const forbidden = [
  [/\bConfii-go\b/g, "Use ?Confii Go?."],
  [/\bconfii go\b/g, "Use ?Confii Go?."],
];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) await walk(absolute);
    else if (/\.(md|mdx|tsx)$/.test(entry.name)) {
      const text = await readFile(absolute, "utf8");
      for (const [pattern, message] of forbidden) {
        for (const match of text.matchAll(pattern)) {
          const line = text.slice(0, match.index).split("\n").length;
          violations.push(`${absolute}:${line}: ${message}`);
        }
      }
    }
  }
}

for (const root of roots) await walk(root);
if (violations.length) {
  console.error(violations.join("\n"));
  process.exit(1);
}
console.log("Terminology checks passed.");
