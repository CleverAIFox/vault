---
type: source
created: 2026-12-23
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
url: https://code.claude.com/docs/en/memory
creator: ["Anthropic"]
part_of: []
claim: Claude Code는 v2.1.277부터 AGENTS.md를 프로젝트 지침으로 읽되, 기본값으로는 작업 폴더나 그 위에 CLAUDE.md가 없을 때만 읽는다.
checked: 2026-12-23
archive:
---
# Claude Code AGENTS.md 읽기

> 한 줄 요약: Claude Code 공식 문서 "How Claude remembers your project". aind가 지침 파일을 AGENTS.md 하나로 두는 근거다.

## 출처
- 저자·기관: Anthropic, Claude Code 문서(memory). 페이지 날짜는 표시 없음

## 핵심 세 줄
1. AGENTS.md를 직접 읽으려면 Claude Code v2.1.277 이상이 필요하다.
2. 기본값은 작업 폴더나 그 위에 CLAUDE.md(.claude/CLAUDE.md, CLAUDE.local.md 포함)가 없을 때만 AGENTS.md를 읽는다. ~/.claude/CLAUDE.md는 따지지 않는다.
3. CLAUDE.md에 `@AGENTS.md`를 적어 가져올 수 있고, /config의 Project instructions 설정으로 둘 다 읽게 바꿀 수 있다.

## 절별 요약
- 설정 값: claude-md-or-agents-md(기본), claude-md-and-agents-md, claude-md, managed-only.
- AGENTS.local.md, AGENTS.override.md, `.agents/` 아래 파일은 읽지 않는다.
- 변경 기록에서 AGENTS.md를 처음 언급한 판은 「확인 필요」.

## 내 생각
- 저장소에 CLAUDE.md를 두지 않으면 AGENTS.md 하나로 Claude Code와 다른 에이전트가 같은 지침을 읽는다.
- AGENTS.md가 PROJECT.md를 가리키므로, PROJECT.md는 자동으로 읽히지 않고 에이전트가 지시를 따라 연다.

## 어디에 쓸까
- aind ADR-0001(에이전트 규칙 소유 분리)
- vault PROJECT.md
