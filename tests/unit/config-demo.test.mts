import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { mergeDemo } from "../../src/utils/configDemo.ts";

describe("mergeDemo", () => {
  it("preserves defaults when optional layers are disabled", () => {
    assert.deepEqual(mergeDemo(false, false), {
      host: "127.0.0.1",
      port: 8080,
      log: "info",
      origins: {
        host: "default.yaml",
        port: "default.yaml",
        log: "default.yaml",
      },
    });
  });

  it("applies production before the environment override", () => {
    const result = mergeDemo(true, true);
    assert.equal(result.host, "0.0.0.0");
    assert.equal(result.port, 9090);
    assert.equal(result.log, "warn");
    assert.equal(result.origins.port, "MYAPP_SERVER__PORT");
  });
});
