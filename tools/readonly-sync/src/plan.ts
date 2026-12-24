// 원격 파일 목록과 기기에 받아 둔 목록을 비교해 할 일을 정한다. 입출력이 없는 순수 함수다.

export interface RemoteEntry {
  path: string;
  /** git blob SHA */
  sha: string;
}

/** 이 플러그인이 받아 둔 파일: 경로 → blob SHA */
export type Manifest = Record<string, string>;

export interface Rename {
  from: string;
  to: string;
}

export interface Plan {
  download: RemoteEntry[];
  rename: Rename[];
  remove: string[];
  /** 계획을 모두 적용한 뒤의 목록 */
  next: Manifest;
}

export function planSync(remote: RemoteEntry[], manifest: Manifest): Plan {
  const next: Manifest = {};
  for (const e of remote) next[e.path] = e.sha;

  const gone = Object.keys(manifest).filter((p) => !(p in next));
  const goneBySha = new Map<string, string[]>();
  for (const p of gone) {
    const list = goneBySha.get(manifest[p]) ?? [];
    list.push(p);
    goneBySha.set(manifest[p], list);
  }

  const download: RemoteEntry[] = [];
  const rename: Rename[] = [];
  for (const e of remote) {
    if (manifest[e.path] === e.sha) continue;
    const isNewPath = !(e.path in manifest);
    const candidates = isNewPath ? goneBySha.get(e.sha) : undefined;
    if (candidates && candidates.length > 0) {
      // 내용이 같은 파일이 다른 경로에서 사라졌다: 내려받지 않고 옮긴다.
      rename.push({ from: candidates.shift() as string, to: e.path });
    } else {
      download.push(e);
    }
  }

  const renamedFrom = new Set(rename.map((r) => r.from));
  const remove = gone.filter((p) => !renamedFrom.has(p));
  return { download, rename, remove, next };
}

export function isEmpty(plan: Plan): boolean {
  return plan.download.length === 0 && plan.rename.length === 0 && plan.remove.length === 0;
}
