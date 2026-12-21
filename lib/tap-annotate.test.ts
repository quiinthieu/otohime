import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("CI can annotate empty output and failed TAP tests without an E2E reporter", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "tap-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "results.tap");
  const summary = join(dir, "summary.md");
  const annotate = (tap: string) => {
    writeFileSync(file, tap);
    return execFileSync(process.execPath, ["scripts/tap-annotate.mjs", file], {
      encoding: "utf8",
      env: { ...process.env, GITHUB_STEP_SUMMARY: summary },
    });
  };
  assert.match(
    annotate(""),
    /^::error title=npm test failed with no failed test/,
  );
  const output = annotate(`not ok 1 - input: one,two
  ---
  location: 'lib/sample.test.ts:42:3'
  error: '50%'
  code: 'ERR_ASSERTION'
  ...
`);
  assert.equal(
    output,
    "::error file=lib/sample.test.ts,line=42,title=npm test failed%3A input%3A one%2Ctwo::error: '50%25'%0Acode: 'ERR_ASSERTION'\n",
  );
  assert.match(
    readFileSync(summary, "utf8"),
    /input: one,two[\s\S]*lib\/sample.test.ts:42[\s\S]*50%/,
  );
});
