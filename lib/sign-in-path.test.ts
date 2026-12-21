import assert from "node:assert/strict";
import test from "node:test";
import { signInPath } from "./sign-in-path.ts";

const origin = "https://otohime.dev";

test("sign-in rejects unsafe return paths after query decoding", () => {
  for (const value of [
    "/%09/evil.com",
    "/%0a/evil.com",
    "/%0d/evil.com",
    "/%00/evil.com",
    "/%7f/evil.com",
    "//evil.com",
    "/\\evil.com",
    "https://evil.com",
    "/games/..//evil.com",
    "/%2e//evil.com",
  ]) {
    const raw = new URLSearchParams("next=" + value).get("next");
    assert.equal(signInPath(raw, origin), "/", value);
  }
  assert.equal(signInPath(null, origin), "/");
});

test("sign-in preserves local paths, queries and fragments", () => {
  const path = "/games/botw?tab=armor#star";
  assert.equal(signInPath(path, origin), path);
  assert.equal(signInPath("/notes/../account", origin), "/account");
});
