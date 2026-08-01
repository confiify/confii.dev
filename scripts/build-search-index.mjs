import { promises as fs } from "node:fs";
import path from "node:path";

const roots = [
  { directory: "docs", prefix: "/docs/" },
  { directory: "blog", prefix: "/blog/" },
  { directory: "src/pages", prefix: "/" },
];
const extensions = new Set([".md", ".mdx"]);

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(directory, entry.name);
      return entry.isDirectory() ? walk(fullPath) : fullPath;
    }),
  );
  return files.flat();
}

function frontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const values = {};
  if (!match) return values;
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator < 0) continue;
    values[line.slice(0, separator).trim()] = line
      .slice(separator + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return values;
}

function plainText(source) {
  return source
    .replace(/^---[\s\S]*?---/m, "")
    .replace(/\{[\s\S]*?\}/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function routeFor(file, root, metadata) {
  const relative = path
    .relative(root.directory, file)
    .replace(/\\/g, "/")
    .replace(/\.(md|mdx)$/i, "")
    .replace(/\/index$/i, "");
  const slug = metadata.slug || relative.replace(/^\d{4}-\d{2}-\d{2}-/, "");
  return `${root.prefix}${slug === "index" ? "" : `${slug}/`}`;
}

const documents = [
  {
    title: "Confii",
    description: "Complete configuration management across languages.",
    url: "/",
    content:
      "Load merge validate resolve secrets trace origins detect drift reload snapshot rollback Go Python TypeScript Rust.",
  },
];

for (const root of roots) {
  const files = (await walk(root.directory)).filter((file) =>
    extensions.has(path.extname(file)),
  );
  for (const file of files) {
    const source = await fs.readFile(file, "utf8");
    const metadata = frontMatter(source);
    const heading = source.match(/^#\s+(.+)$/m)?.[1];
    const text = plainText(source);
    documents.push({
      title: metadata.title || heading || path.basename(file),
      description: metadata.description || text.slice(0, 180),
      url: routeFor(file, root, metadata),
      content: text.slice(0, 4000),
    });
  }
}

documents.sort((a, b) => a.title.localeCompare(b.title));
await fs.writeFile(
  "static/search-index.json",
  `${JSON.stringify(documents, null, 2)}\n`,
  "utf8",
);
console.log(`Generated local search index with ${documents.length} entries.`);
