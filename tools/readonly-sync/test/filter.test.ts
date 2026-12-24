import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULT_EXCLUDES, DEFAULT_EXTENSIONS, parseList, shouldSync } from "../src/filter.ts";

const opts = { extensions: DEFAULT_EXTENSIONS, excludePrefixes: DEFAULT_EXCLUDES };

test("노트와 그림은 받는다", () => {
  assert.ok(shouldSync("30-concepts/조례 제정 범위.md", opts));
  assert.ok(shouldSync("README.md", opts));
  assert.ok(shouldSync("assets/a.PNG", opts));
});

test("점으로 시작하는 경로는 받지 않는다", () => {
  assert.ok(!shouldSync(".obsidian/app.json", opts));
  assert.ok(!shouldSync(".github/workflows/ci.yml", opts));
  assert.ok(!shouldSync("notes/.hidden.md", opts));
});

test("제외 경로와 다른 확장자는 받지 않는다", () => {
  assert.ok(!shouldSync("tools/readonly-sync/README.md", opts));
  assert.ok(!shouldSync("schema.yaml", opts));
  assert.ok(!shouldSync("scripts/check_notes.py", opts));
  assert.ok(!shouldSync("LICENSE", opts));
  assert.ok(!shouldSync("dir.md/file", opts));
});

test("목록 입력을 정리한다", () => {
  assert.deepEqual(parseList(" md, .PNG ,, pdf", true), ["md", "png", "pdf"]);
  assert.deepEqual(parseList("tools/, private/"), ["tools/", "private/"]);
});
