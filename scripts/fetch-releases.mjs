import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.join(root, "src", "data", "release.json");
const fallback = JSON.parse(await readFile(target, "utf8"));

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

try {
  const response = await fetch(
    "https://api.github.com/repos/confiify/confii-go/releases/latest",
    {
      headers,
      signal: AbortSignal.timeout(5000),
    },
  );
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  const release = await response.json();
  if (!/^v\d+\.\d+\.\d+$/.test(release.tag_name)) {
    throw new Error("Latest release tag is not a stable semantic version");
  }

  const next = {
    ...fallback,
    version: release.tag_name,
    date: release.published_at.slice(0, 10),
    releaseUrl: release.html_url,
  };
  const temp = `${target}.tmp`;
  await writeFile(temp, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  await rename(temp, target);
  console.log(`Updated release fallback to ${next.version}`);
} catch (error) {
  console.warn(
    `Release update skipped; checked-in ${fallback.version} remains valid: ${error.message}`,
  );
}
