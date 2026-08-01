import { createServer } from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { brotliCompress } from "node:zlib";
import { promisify } from "node:util";
import { URL } from "node:url";

const compress = promisify(brotliCompress);
const root = path.resolve("build");
const port = Number(process.env.PORT || 4173);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};
const compressible = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".svg",
  ".txt",
  ".xml",
]);

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(
      new URL(request.url || "/", "http://localhost").pathname,
    );
    const relative = pathname.endsWith("/")
      ? `${pathname}index.html`
      : pathname;
    const file = path.resolve(root, `.${relative}`);
    if (!file.startsWith(`${root}${path.sep}`)) throw new Error("Invalid path");
    const body = await fs.readFile(file);
    const extension = path.extname(file).toLowerCase();
    const acceptsBrotli = request.headers["accept-encoding"]?.includes("br");
    const output =
      acceptsBrotli && compressible.has(extension)
        ? await compress(body)
        : body;
    response.writeHead(200, {
      "Cache-Control": file.includes(`${path.sep}assets${path.sep}`)
        ? "public, max-age=31536000, immutable"
        : "public, max-age=0, must-revalidate",
      "Content-Encoding": output === body ? "identity" : "br",
      "Content-Type": types[extension] || "application/octet-stream",
      Vary: "Accept-Encoding",
    });
    response.end(output);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Production preview ready on http://localhost:${port}`);
});
