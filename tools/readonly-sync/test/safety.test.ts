// 안전 규칙: GitHub에 쓰지 않는다, 토큰을 설정 파일에 저장하지 않는다.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { DEFAULT_SETTINGS, fromPersisted, toPersisted } from "../src/settings.ts";

const srcDir = join(import.meta.dirname, "..", "src");
const sources = readdirSync(srcDir).map((f) => readFileSync(join(srcDir, f), "utf8"));

test("소스에 GET 말고 다른 HTTP 메서드가 없다", () => {
  const all = sources.join("\n");
  const methods = [...all.matchAll(/method:\s*["'`](\w+)["'`]/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(methods)], ["GET"]);
  assert.doesNotMatch(all, /["'`](POST|PUT|PATCH|DELETE)["'`]/);
});

test("requestUrl은 GET 함수 한 곳에서만 부른다", () => {
  const count = sources.join("\n").match(/requestUrl\(/g)?.length ?? 0;
  assert.equal(count, 1);
});

test("설정 파일에는 알려진 키만 저장한다(토큰이 섞여도 빠진다)", () => {
  const withToken = { ...DEFAULT_SETTINGS, token: "github_pat_secret" } as unknown as typeof DEFAULT_SETTINGS;
  const saved = JSON.stringify(toPersisted(withToken));
  assert.doesNotMatch(saved, /github_pat_secret|token/i);
  const loaded = fromPersisted({ token: "github_pat_secret", owner: "x" });
  assert.equal(loaded.owner, "x");
  assert.doesNotMatch(JSON.stringify(loaded), /github_pat_secret/);
});

test("기본 설정의 manifest는 공유되지 않는다", () => {
  const a = fromPersisted(undefined);
  a.manifest["x.md"] = "1";
  assert.deepEqual(fromPersisted(undefined).manifest, {});
});
