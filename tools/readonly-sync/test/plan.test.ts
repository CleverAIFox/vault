import assert from "node:assert/strict";
import { test } from "node:test";
import { isEmpty, planSync } from "../src/plan.ts";

test("같은 목록이면 할 일이 없다", () => {
  const plan = planSync([{ path: "a.md", sha: "1" }], { "a.md": "1" });
  assert.ok(isEmpty(plan));
});

test("새 파일과 바뀐 파일만 받는다", () => {
  const plan = planSync(
    [
      { path: "a.md", sha: "1" },
      { path: "b.md", sha: "2b" },
      { path: "c.md", sha: "3" },
    ],
    { "a.md": "1", "b.md": "2" },
  );
  assert.deepEqual(plan.download.map((e) => e.path).sort(), ["b.md", "c.md"]);
  assert.deepEqual(plan.remove, []);
  assert.deepEqual(plan.rename, []);
});

test("사라진 파일은 지운다", () => {
  const plan = planSync([{ path: "a.md", sha: "1" }], { "a.md": "1", "old.md": "9" });
  assert.deepEqual(plan.remove, ["old.md"]);
  assert.deepEqual(plan.next, { "a.md": "1" });
});

test("내용이 같은 채 경로만 바뀌면 옮긴다", () => {
  const plan = planSync([{ path: "new/x.md", sha: "7" }], { "old/x.md": "7" });
  assert.deepEqual(plan.rename, [{ from: "old/x.md", to: "new/x.md" }]);
  assert.deepEqual(plan.download, []);
  assert.deepEqual(plan.remove, []);
});

test("이름이 바뀌고 내용도 바뀌면 지우고 받는다", () => {
  const plan = planSync([{ path: "new.md", sha: "8" }], { "old.md": "7" });
  assert.deepEqual(plan.rename, []);
  assert.deepEqual(plan.download.map((e) => e.path), ["new.md"]);
  assert.deepEqual(plan.remove, ["old.md"]);
});

test("같은 내용의 파일 둘이 옮겨지면 각각 하나씩 짝짓는다", () => {
  const plan = planSync(
    [
      { path: "n1.md", sha: "s" },
      { path: "n2.md", sha: "s" },
    ],
    { "o1.md": "s", "o2.md": "s" },
  );
  assert.equal(plan.rename.length, 2);
  assert.deepEqual(new Set(plan.rename.map((r) => r.from)), new Set(["o1.md", "o2.md"]));
  assert.deepEqual(plan.remove, []);
});

test("기존 경로가 그대로 있는데 내용이 같은 새 파일이 생기면 복사가 아니라 받는다", () => {
  const plan = planSync(
    [
      { path: "a.md", sha: "s" },
      { path: "copy.md", sha: "s" },
    ],
    { "a.md": "s" },
  );
  assert.deepEqual(plan.rename, []);
  assert.deepEqual(plan.download.map((e) => e.path), ["copy.md"]);
});

test("처음 동기화는 모두 받는다", () => {
  const plan = planSync(
    [
      { path: "a.md", sha: "1" },
      { path: "b/c.md", sha: "2" },
    ],
    {},
  );
  assert.equal(plan.download.length, 2);
});
