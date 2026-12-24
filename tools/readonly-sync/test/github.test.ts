import assert from "node:assert/strict";
import { test } from "node:test";
import { GitHubReader, encodePath, type HttpResponse } from "../src/github.ts";

const SHA = "a".repeat(40);

function res(status: number, text = ""): HttpResponse {
  return { status, text, arrayBuffer: new TextEncoder().encode(text).buffer as ArrayBuffer };
}

interface Call {
  url: string;
  headers: Record<string, string>;
}

function fakeGet(responder: (c: Call) => HttpResponse) {
  const calls: Call[] = [];
  const get = async (url: string, headers: Record<string, string>) => {
    const c = { url, headers };
    calls.push(c);
    return responder(c);
  };
  return { get, calls };
}

test("토큰이 없으면 인증 헤더 없이 읽는다", async () => {
  const { get, calls } = fakeGet(() => res(200, SHA));
  const r = new GitHubReader(get, "o", "r", () => null, () => assert.fail("호출되면 안 됨"));
  assert.equal(await r.latestSha("main"), SHA);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].headers.Authorization, undefined);
  assert.equal(calls[0].url, "https://api.github.com/repos/o/r/commits/main");
});

test("토큰이 거부되면 토큰 없이 다시 읽고 한 번 알린다", async () => {
  let rejected = 0;
  const { get, calls } = fakeGet((c) => (c.headers.Authorization ? res(401, '{"message":"Bad credentials"}') : res(200, SHA)));
  const r = new GitHubReader(get, "o", "r", () => "tok", () => rejected++);
  assert.equal(await r.latestSha("main"), SHA);
  assert.equal(await r.latestSha("main"), SHA);
  assert.equal(rejected, 1);
  // 첫 요청: 토큰 → 거부 → 토큰 없이. 둘째 요청: 처음부터 토큰 없이.
  assert.deepEqual(
    calls.map((c) => Boolean(c.headers.Authorization)),
    [true, false, false],
  );
});

test("403 Bad credentials도 토큰 거부로 본다", async () => {
  let rejected = 0;
  const { get } = fakeGet((c) => (c.headers.Authorization ? res(403, '{"message":"Bad credentials"}') : res(200, SHA)));
  const r = new GitHubReader(get, "o", "r", () => "tok", () => rejected++);
  assert.equal(await r.latestSha("main"), SHA);
  assert.equal(rejected, 1);
});

test("한도 초과 403은 토큰 거부가 아니라 오류다", async () => {
  const { get } = fakeGet(() => res(403, '{"message":"API rate limit exceeded"}'));
  const r = new GitHubReader(get, "o", "r", () => null, () => assert.fail("호출되면 안 됨"));
  await assert.rejects(r.latestSha("main"), /403/);
});

test("raw 파일에는 토큰을 보내지 않고 경로를 인코딩한다", async () => {
  const { get, calls } = fakeGet(() => res(200, "본문"));
  const r = new GitHubReader(get, "o", "r", () => "tok", () => {});
  await r.raw(SHA, "30-concepts/조례 제정 범위.md");
  assert.equal(calls[0].headers.Authorization, undefined);
  assert.equal(calls[0].url, `https://raw.githubusercontent.com/o/r/${SHA}/${encodePath("30-concepts/조례 제정 범위.md")}`);
  assert.ok(!calls[0].url.includes(" "));
});

test("tree는 일반 파일만 돌려주고 잘린 목록은 거부한다", async () => {
  const body = {
    truncated: false,
    tree: [
      { path: "a.md", type: "blob", mode: "100644", sha: "1" },
      { path: "d", type: "tree", mode: "040000", sha: "2" },
      { path: "link.md", type: "blob", mode: "120000", sha: "3" },
      { path: "sub", type: "commit", mode: "160000", sha: "4" },
    ],
  };
  const ok = new GitHubReader(fakeGet(() => res(200, JSON.stringify(body))).get, "o", "r", () => null, () => {});
  assert.deepEqual((await ok.tree(SHA)).map((e) => e.path), ["a.md"]);

  const cut = new GitHubReader(fakeGet(() => res(200, JSON.stringify({ ...body, truncated: true }))).get, "o", "r", () => null, () => {});
  await assert.rejects(cut.tree(SHA), /잘려서/);
});

test("커밋 SHA가 아닌 응답은 거부한다", async () => {
  const r = new GitHubReader(fakeGet(() => res(200, "<html>")).get, "o", "r", () => null, () => {});
  await assert.rejects(r.latestSha("main"), /SHA/);
});
