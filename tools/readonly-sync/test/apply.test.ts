import assert from "node:assert/strict";
import { test } from "node:test";
import { applyPlan, joinRoot, type FileOps } from "../src/apply.ts";
import { planSync } from "../src/plan.ts";

function memFs(initial: Record<string, string>) {
  const files = new Map(Object.entries(initial));
  const dec = new TextDecoder();
  const ops: FileOps = {
    exists: async (p) => files.has(p),
    write: async (p, d) => void files.set(p, dec.decode(d)),
    remove: async (p) => void files.delete(p),
    rename: async (a, b) => {
      const v = files.get(a);
      if (v === undefined) throw new Error("없음");
      files.delete(a);
      files.set(b, v);
    },
  };
  return { files, ops };
}

const remote: Record<string, string> = { "a.md": "A2", "moved/b.md": "B", "c.md": "C" };
const fetchRaw = async (p: string) => new TextEncoder().encode(remote[p]).buffer as ArrayBuffer;

test("받기, 옮기기, 지우기를 적용하고 사용자 파일은 남긴다", async () => {
  const { files, ops } = memFs({ "a.md": "A1", "b.md": "B", "gone.md": "G", "mine.md": "내 파일" });
  const plan = planSync(
    [
      { path: "a.md", sha: "a2" },
      { path: "moved/b.md", sha: "b" },
      { path: "c.md", sha: "c" },
    ],
    { "a.md": "a1", "b.md": "b", "gone.md": "g" },
  );
  const r = await applyPlan(plan, ops, fetchRaw, "");
  assert.deepEqual(r, { downloaded: 2, renamed: 1, removed: 1 });
  assert.deepEqual(Object.fromEntries(files), { "a.md": "A2", "moved/b.md": "B", "c.md": "C", "mine.md": "내 파일" });
});

test("옮길 원본이 없으면 내려받는다", async () => {
  const { files, ops } = memFs({});
  const plan = planSync([{ path: "moved/b.md", sha: "b" }], { "b.md": "b" });
  const r = await applyPlan(plan, ops, fetchRaw, "");
  assert.equal(r.downloaded, 1);
  assert.equal(files.get("moved/b.md"), "B");
});

test("받을 폴더를 앞에 붙인다", async () => {
  assert.equal(joinRoot("", "a.md"), "a.md");
  assert.equal(joinRoot("/vault/", "a.md"), "vault/a.md");
  const { files, ops } = memFs({});
  await applyPlan(planSync([{ path: "c.md", sha: "c" }], {}), ops, fetchRaw, "gh");
  assert.ok(files.has("gh/c.md"));
});
