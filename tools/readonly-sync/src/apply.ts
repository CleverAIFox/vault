// 계획을 기기의 파일에 적용한다. 파일 조작은 FileOps로 받아 시험에서 바꿔 끼운다.

import type { Plan } from "./plan.ts";

export interface FileOps {
  exists(path: string): Promise<boolean>;
  write(path: string, data: ArrayBuffer): Promise<void>;
  remove(path: string): Promise<void>;
  rename(from: string, to: string): Promise<void>;
}

export interface ApplyResult {
  downloaded: number;
  renamed: number;
  removed: number;
}

export function joinRoot(root: string, path: string): string {
  const r = root.replace(/^\/+|\/+$/g, "");
  return r === "" ? path : `${r}/${path}`;
}

export async function applyPlan(
  plan: Plan,
  ops: FileOps,
  fetchRaw: (path: string) => Promise<ArrayBuffer>,
  root: string,
): Promise<ApplyResult> {
  const result: ApplyResult = { downloaded: 0, renamed: 0, removed: 0 };
  const local = (p: string) => joinRoot(root, p);

  for (const r of plan.rename) {
    if (await ops.exists(local(r.from))) {
      if (await ops.exists(local(r.to))) await ops.remove(local(r.to));
      await ops.rename(local(r.from), local(r.to));
      result.renamed++;
    } else {
      // 옮길 원본이 기기에 없으면 내려받는다.
      await ops.write(local(r.to), await fetchRaw(r.to));
      result.downloaded++;
    }
  }
  for (const e of plan.download) {
    await ops.write(local(e.path), await fetchRaw(e.path));
    result.downloaded++;
  }
  for (const p of plan.remove) {
    if (await ops.exists(local(p))) {
      await ops.remove(local(p));
      result.removed++;
    }
  }
  return result;
}
