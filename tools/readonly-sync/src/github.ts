// GitHub에서 읽기만 한다. 이 모듈의 HTTP 함수 타입에는 메서드가 없다: 늘 GET이다.

export interface HttpResponse {
  status: number;
  text: string;
  arrayBuffer: ArrayBuffer;
}

/** GET 요청만 보내는 함수. 구현은 main.ts에 있고 method를 "GET"으로 고정한다. */
export type HttpGet = (url: string, headers: Record<string, string>) => Promise<HttpResponse>;

export interface TreeEntry {
  path: string;
  type: string;
  mode: string;
  sha: string;
}

export class GitHubError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const API = "https://api.github.com";
const RAW = "https://raw.githubusercontent.com";

export function encodePath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/");
}

/** 토큰이 거부된 응답인가(만료, 취소, 잘못된 토큰). */
export function isTokenRejected(res: HttpResponse): boolean {
  if (res.status === 401) return true;
  return res.status === 403 && /bad credentials/i.test(res.text);
}

export class GitHubReader {
  private tokenUsable = true;
  private readonly get: HttpGet;
  private readonly owner: string;
  private readonly repo: string;
  private readonly token: () => string | null;
  private readonly onTokenRejected: () => void;

  constructor(get: HttpGet, owner: string, repo: string, token: () => string | null, onTokenRejected: () => void) {
    this.get = get;
    this.owner = owner;
    this.repo = repo;
    this.token = token;
    this.onTokenRejected = onTokenRejected;
  }

  /** 토큰이 있으면 붙여 보내고, 거부되면 토큰 없이 한 번 더 보낸다. 토큰은 api.github.com에만 보낸다. */
  private async api(path: string, accept: string): Promise<HttpResponse> {
    const url = `${API}/repos/${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repo)}${path}`;
    const base = { Accept: accept, "X-GitHub-Api-Version": "2022-11-28" };
    const token = this.tokenUsable ? this.token() : null;
    if (token) {
      const res = await this.get(url, { ...base, Authorization: `Bearer ${token}` });
      if (!isTokenRejected(res)) return check(res, url);
      this.tokenUsable = false;
      this.onTokenRejected();
    }
    return check(await this.get(url, base), url);
  }

  async latestSha(branch: string): Promise<string> {
    const res = await this.api(`/commits/${encodeURIComponent(branch)}`, "application/vnd.github.sha");
    const sha = res.text.trim();
    if (!/^[0-9a-f]{40}$/.test(sha)) throw new GitHubError(`커밋 SHA가 아닌 응답: ${sha.slice(0, 40)}`, res.status);
    return sha;
  }

  async tree(commitSha: string): Promise<TreeEntry[]> {
    const res = await this.api(`/git/trees/${commitSha}?recursive=1`, "application/vnd.github+json");
    const body = JSON.parse(res.text) as { tree: TreeEntry[]; truncated: boolean };
    if (body.truncated) throw new GitHubError("파일 목록이 잘려서 왔다(저장소가 너무 크다). 동기화하지 않았다.", res.status);
    // 일반 파일만(심볼릭 링크 120000, 하위 모듈 commit 제외)
    return body.tree.filter((e) => e.type === "blob" && e.mode !== "120000");
  }

  async raw(commitSha: string, path: string): Promise<ArrayBuffer> {
    const url = `${RAW}/${encodeURIComponent(this.owner)}/${encodeURIComponent(this.repo)}/${commitSha}/${encodePath(path)}`;
    return check(await this.get(url, {}), url).arrayBuffer;
  }
}

function check(res: HttpResponse, url: string): HttpResponse {
  if (res.status >= 200 && res.status < 300) return res;
  const hint = res.status === 403 || res.status === 429 ? " (요청 한도 초과일 수 있다)" : "";
  throw new GitHubError(`GitHub ${res.status}${hint}: ${url.replace(/\?.*$/, "")}`, res.status);
}
