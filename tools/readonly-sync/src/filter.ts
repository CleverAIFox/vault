// 어떤 저장소 경로를 기기로 받을지 정한다.

export interface FilterOptions {
  /** 받을 확장자(점 없이, 소문자). */
  extensions: string[];
  /** 받지 않을 경로 앞부분(예: "tools/"). */
  excludePrefixes: string[];
}

export const DEFAULT_EXTENSIONS = ["md", "canvas", "png", "jpg", "jpeg", "gif", "svg", "webp", "pdf"];
export const DEFAULT_EXCLUDES = ["tools/"];

export function shouldSync(path: string, opts: FilterOptions): boolean {
  if (path.split("/").some((seg) => seg.startsWith("."))) return false;
  if (opts.excludePrefixes.some((p) => p !== "" && path.startsWith(p))) return false;
  const dot = path.lastIndexOf(".");
  if (dot < 0 || dot < path.lastIndexOf("/")) return false;
  const ext = path.slice(dot + 1).toLowerCase();
  return opts.extensions.includes(ext);
}

/** "md, PNG ,.pdf" 같은 입력을 ["md","png","pdf"]로 바꾼다. */
export function parseList(text: string, stripDot = false): string[] {
  return text
    .split(",")
    .map((s) => s.trim())
    .map((s) => (stripDot ? s.replace(/^\./, "").toLowerCase() : s))
    .filter((s) => s !== "");
}
