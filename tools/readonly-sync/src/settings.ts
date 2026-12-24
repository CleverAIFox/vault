// 플러그인 설정. 토큰은 여기에 없다: Obsidian secretStorage에만 둔다.

import { DEFAULT_EXCLUDES, DEFAULT_EXTENSIONS } from "./filter.ts";
import type { Manifest } from "./plan.ts";

export const SECRET_ID = "vault-readonly-sync-token";

export interface SyncSettings {
  owner: string;
  repo: string;
  branch: string;
  /** 기기 보관함 안에서 받을 폴더. 빈 문자열이면 보관함 맨 위 */
  targetFolder: string;
  extensions: string[];
  excludePrefixes: string[];
  /** 마지막으로 다 받은 커밋 */
  lastSha: string | null;
  manifest: Manifest;
}

export const DEFAULT_SETTINGS: SyncSettings = {
  owner: "CleverAIFox",
  repo: "vault",
  branch: "main",
  targetFolder: "",
  extensions: [...DEFAULT_EXTENSIONS],
  excludePrefixes: [...DEFAULT_EXCLUDES],
  lastSha: null,
  manifest: {},
};

const KEYS = Object.keys(DEFAULT_SETTINGS) as (keyof SyncSettings)[];

/** data.json에 쓸 값. 알려진 키만 남겨, 토큰 같은 다른 값이 섞여도 저장되지 않게 한다. */
export function toPersisted(s: SyncSettings): SyncSettings {
  const out = {} as Record<string, unknown>;
  for (const k of KEYS) out[k] = s[k];
  return out as unknown as SyncSettings;
}

export function fromPersisted(raw: unknown): SyncSettings {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const merged = { ...DEFAULT_SETTINGS, manifest: {} } as Record<string, unknown>;
  for (const k of KEYS) if (k in obj) merged[k] = obj[k];
  return toPersisted(merged as unknown as SyncSettings);
}
