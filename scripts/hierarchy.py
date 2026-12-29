"""개념 노트의 위계를 검사하고 센다(vault#36, 사용자 결정 2026-12-29).

이 스크립트는 vault가 소유한다(aind 템플릿 밖). 위계는 schema.yaml의
broader_generic(종류), broader_partitive(부분), broader_instantial(사례)다.

    python scripts/hierarchy.py check
        훅과 CI: 모든 개념 노트가 상위 개념(broader_*)이나 「상위 없음」(no_broader)을
        하나만 적었는지, 위계가 순환하지 않는지, 머리 정보의 관계마다 본문 「관계」 절에
        그 노트를 가리키는 줄이 있는지(상위 개념이면 근거 「자료」나 「정의 견줌」까지) 본다.
        어긋나면 1(막는다)
    python scripts/hierarchy.py report [--out 파일]
        때때로: 상위 없는 노트, 이어지지 않은 노트, 가장 큰 덩어리, 자식이 많은 노트,
        아무 노트도 가리키지 않는 자료 노트를 센다. 고치지 않고 늘 0
    python scripts/hierarchy.py pr --base <커밋> < PR본문
        PR: 개념 노트를 새로 쓰거나 정의를 바꿨으면 PR 본문의 「## 위계 다시 봄」 칸에
        부모·형제·자식을 다시 본 기록이 있어야 한다. 없으면 1

자동으로 고치지 않는다. 고칠 곳만 알린다.
"""

from __future__ import annotations

import re
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

import yaml

LOADER = getattr(yaml, "CSafeLoader", yaml.SafeLoader)
ROOT = Path(__file__).resolve().parent.parent
FOLDER = "30-concepts"
BROADER = ("broader_generic", "broader_partitive", "broader_instantial")
LINK_FIELDS = BROADER + ("related", "prerequisites")
NO_BROADER = "no_broader"
MANY_CHILDREN = 15
LINK = re.compile(r"(?<!!)\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]")
SECTION = "## 위계 다시 봄"
RELATION_SECTION = "## 관계"
BASIS_WORDS = ("자료", "정의 견줌")
SOURCES = "60-sources"


def front(text: str) -> tuple[dict, str]:
    """머리 정보와 본문."""
    if text.startswith("---\n"):
        parts = text.split("---\n", 2)
        if len(parts) == 3:
            data = yaml.load(parts[1], Loader=LOADER)
            return (data if isinstance(data, dict) else {}), parts[2]
    return {}, text


def names(values: object) -> list[str]:
    """[[링크]] 목록에서 노트 이름만."""
    if not isinstance(values, list):
        return []
    out = []
    for v in values:
        m = LINK.fullmatch(str(v).strip())
        if m:
            out.append(m.group(1).strip())
    return out


def load(root: Path) -> dict[str, tuple[dict, str]]:
    """개념 노트 이름 → (머리 정보, 본문)."""
    notes = {}
    for p in sorted((root / FOLDER).glob("*.md")):
        notes[p.stem] = front(p.read_text(encoding="utf-8"))
    return notes


def parents(fm: dict) -> list[str]:
    return [n for k in BROADER for n in names(fm.get(k))]


def cycles(notes: dict[str, tuple[dict, str]]) -> list[list[str]]:
    """위계(세 종류를 한 그래프로)를 따라 처음 노트로 돌아오는 순환."""
    graph = {n: [p for p in parents(fm) if p in notes] for n, (fm, _) in notes.items()}
    state: dict[str, int] = {}
    found: list[list[str]] = []
    for start in graph:
        if state.get(start):
            continue
        stack = [(start, iter(graph[start]))]
        path = [start]
        state[start] = 1
        while stack:
            node, it = stack[-1]
            nxt = next(it, None)
            if nxt is None:
                state[node] = 2
                stack.pop()
                path.pop()
            elif state.get(nxt) == 1:
                found.append(path[path.index(nxt):] + [nxt])
            elif not state.get(nxt):
                state[nxt] = 1
                stack.append((nxt, iter(graph[nxt])))
                path.append(nxt)
    return found


def check(root: Path) -> list[str]:
    notes = load(root)
    errs = []
    for n, (fm, body) in notes.items():
        has = bool(parents(fm))
        reason = fm.get(NO_BROADER)
        if not has and not (isinstance(reason, str) and reason.strip()):
            errs.append(f"{FOLDER}/{n}.md: 상위 개념(broader_*)도 「상위 없음」(no_broader: 까닭)도 없음")
        if has and reason:
            errs.append(f"{FOLDER}/{n}.md: 상위 개념과 「상위 없음」을 함께 적음")
        errs += relation_lines(n, fm, body)
    for c in cycles(notes):
        errs.append("위계 순환: " + " → ".join(c))
    return errs


def relation_section(body: str) -> str:
    """본문 「관계」 절의 글. 없으면 빈 글."""
    m = re.search(rf"^{re.escape(RELATION_SECTION)}\s*\n(.*?)(?=^## |\Z)", body, re.S | re.M)
    return m.group(1) if m else ""


def relation_lines(n: str, fm: dict, body: str) -> list[str]:
    """머리 정보의 관계(LINK_FIELDS)마다 「관계」 절에 그 노트를 가리키는 줄이 있는지 본다.

    상위 개념(BROADER)의 줄에는 근거 종류(「자료」 또는 「정의 견줌」)가 있어야 한다
    (00-hierarchy.md 「부모를 적는 법」).
    """
    lines = relation_section(body).splitlines()
    errs = []
    for k in LINK_FIELDS:
        for t in names(fm.get(k)):
            hit = [ln for ln in lines if t in {m.strip() for m in LINK.findall(ln)}]
            if not hit:
                errs.append(f"{FOLDER}/{n}.md: {k}의 [[{t}]]를 「관계」 절에 적은 줄이 없음")
            elif k in BROADER and not any(w in ln for ln in hit for w in BASIS_WORDS):
                errs.append(f"{FOLDER}/{n}.md: {k}의 [[{t}]] 줄에 근거(「자료」 또는 「정의 견줌」)가 없음")
    return errs


def components(notes: dict[str, tuple[dict, str]]) -> list[set[str]]:
    """개념 노트끼리의 링크(머리 정보와 본문)를 방향 없이 본 덩어리들."""
    adj: dict[str, set[str]] = {n: set() for n in notes}
    for n, (fm, body) in notes.items():
        targets = {t for k in LINK_FIELDS for t in names(fm.get(k))}
        targets |= {m.strip() for m in LINK.findall(body)}
        for t in targets:
            if t in notes and t != n:
                adj[n].add(t)
                adj[t].add(n)
    seen: set[str] = set()
    out = []
    for n in notes:
        if n in seen:
            continue
        comp, todo = set(), [n]
        while todo:
            x = todo.pop()
            if x in comp:
                continue
            comp.add(x)
            todo.extend(adj[x] - comp)
        seen |= comp
        out.append(comp)
    return sorted(out, key=len, reverse=True)


def unlinked_sources(root: Path) -> list[str]:
    """어느 노트도 [[링크]](머리 정보나 본문)로 가리키지 않는 자료 노트."""
    linked: set[str] = set()
    for p in root.glob("[0-9]*/*.md"):
        linked |= {m.strip() for m in LINK.findall(p.read_text(encoding="utf-8"))} - {p.stem}
    return sorted(p.stem for p in (root / SOURCES).glob("*.md") if p.stem not in linked)


def report(root: Path) -> str:
    notes = load(root)
    lonely_sources = unlinked_sources(root)
    with_parent = [n for n, (fm, _) in notes.items() if parents(fm)]
    no_parent = sorted(n for n, (fm, _) in notes.items() if not parents(fm) and fm.get(NO_BROADER))
    missing = sorted(n for n, (fm, _) in notes.items() if not parents(fm) and not fm.get(NO_BROADER))
    comps = components(notes)
    isolated = sorted(n for c in comps if len(c) == 1 for n in c)
    children: dict[str, list[str]] = defaultdict(list)
    for n, (fm, _) in notes.items():
        for p in parents(fm):
            children[p].append(n)
    many = sorted(((p, len(c)) for p, c in children.items() if len(c) > MANY_CHILDREN), key=lambda x: -x[1])
    cyc = cycles(notes)
    lines = [
        "# 위계 보고",
        "",
        "고치지 않고 세기만 한다(vault#36, 사용자 결정 2026-12-29 4번).",
        "",
        "| 항목 | 수 |",
        "| --- | --- |",
        f"| 개념 노트 | {len(notes)} |",
        f"| 상위 개념이 있는 노트 | {len(with_parent)} |",
        f"| 「상위 없음」을 적은 노트 | {len(no_parent)} |",
        f"| 상위 개념도 「상위 없음」도 없는 노트 | {len(missing)} |",
        f"| 가장 큰 덩어리의 노트 | {len(comps[0]) if comps else 0} |",
        f"| 덩어리 수 | {len(comps)} |",
        f"| 이어지지 않은 노트 | {len(isolated)} |",
        f"| 자식이 {MANY_CHILDREN}개를 넘는 노트 | {len(many)} |",
        f"| 위계 순환 | {len(cyc)} |",
        f"| 아무 노트도 가리키지 않는 자료 노트 | {len(lonely_sources)} |",
    ]
    if many:
        lines += ["", f"## 자식이 {MANY_CHILDREN}개를 넘는 노트", ""] + [f"- [[{p}]]: {c}개" for p, c in many]
    if no_parent:
        lines += ["", "## 「상위 없음」", ""]
        lines += [f"- [[{n}]]: {notes[n][0][NO_BROADER]}" for n in no_parent]
    for title, items in (
        ("상위 개념도 「상위 없음」도 없는 노트", missing),
        ("이어지지 않은 노트", isolated),
        ("아무 노트도 가리키지 않는 자료 노트", lonely_sources),
    ):
        if items:
            lines += ["", f"## {title}", ""] + [f"- [[{n}]]" for n in items]
    if cyc:
        lines += ["", "## 위계 순환", ""] + ["- " + " → ".join(c) for c in cyc]
    return "\n".join(lines) + "\n"


def changed_concepts(root: Path, base: str) -> list[str]:
    """base 이후 새로 생기거나 정의(definition)가 바뀐 개념 노트."""
    out = subprocess.run(
        ["git", "-C", str(root), "diff", "-z", "--name-status", "--no-renames", base, "--", FOLDER],
        capture_output=True, text=True, check=True,
    ).stdout
    # -z: 한글 파일 이름을 따옴표와 8진 이스케이프 없이 받는다.
    parts = [x for x in out.split("\0") if x]
    hits = []
    for status, path in zip(parts[0::2], parts[1::2]):
        if status == "D" or not path.endswith(".md"):
            continue
        if status == "A":
            hits.append(Path(path).stem)
            continue
        old = subprocess.run(
            ["git", "-C", str(root), "show", f"{base}:{path}"], capture_output=True, text=True,
        ).stdout
        new = (root / path).read_text(encoding="utf-8")
        if front(old)[0].get("definition") != front(new)[0].get("definition"):
            hits.append(Path(path).stem)
    return hits


def pr_check(root: Path, base: str, body: str) -> list[str]:
    hits = changed_concepts(root, base)
    if not hits:
        return []
    m = re.search(rf"^{re.escape(SECTION)}\s*\n(.*?)(?=^## |\Z)", body, re.S | re.M)
    text = re.sub(r"<!--.*?-->", "", m.group(1), flags=re.S).strip() if m else ""
    if not text or text in {"해당 없음", "없음"}:
        shown = ", ".join(hits[:5]) + (f" 외 {len(hits) - 5}개" if len(hits) > 5 else "")
        return [f"PR 본문: 개념 노트를 새로 쓰거나 정의를 바꿨다({shown}). 「{SECTION}」 칸에 부모·형제·자식을 다시 본 기록을 적는다"]
    return []


def main(argv: list[str]) -> int:
    if len(argv) < 2 or argv[1] not in {"check", "report", "pr"}:
        print(__doc__.strip())
        return 2
    mode = argv[1]
    if mode == "check":
        errs = check(ROOT)
        for e in errs:
            print(e)
        return 1 if errs else 0
    if mode == "report":
        text = report(ROOT)
        if "--out" in argv:
            Path(argv[argv.index("--out") + 1]).write_text(text, encoding="utf-8")
        else:
            print(text, end="")
        return 0
    if "--base" not in argv:
        print("pr에는 --base <커밋>이 필요하다")
        return 2
    errs = pr_check(ROOT, argv[argv.index("--base") + 1], sys.stdin.read())
    for e in errs:
        print(e)
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
