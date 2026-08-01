import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const release = JSON.parse(
  await readFile(
    new URL("../../src/data/release.json", import.meta.url),
    "utf8",
  ),
);

describe("release fallback metadata", () => {
  it("uses an immutable version and source revision", () => {
    assert.match(release.version, /^v\d+\.\d+\.\d+$/);
    assert.match(release.sourceRevision, /^[a-f0-9]{40}$/);
    assert.notEqual(new Date(release.date).toString(), "Invalid Date");
  });

  it("uses canonical HTTPS links", () => {
    assert.equal(new URL(release.repository).protocol, "https:");
    assert.equal(new URL(release.releaseUrl).hostname, "github.com");
  });
});
