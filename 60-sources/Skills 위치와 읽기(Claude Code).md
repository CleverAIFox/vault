---
type: source
created: 2026-12-27
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://code.claude.com/docs/en/skills.md
creator: ["Anthropic"]
claim: Claude Code는 프로젝트 스킬을 `.claude/skills/<이름>/SKILL.md`에서 읽고, 그 `<이름>` 항목이 다른 곳의 폴더를 가리키는 링크여도 대상의 SKILL.md를 읽는다. 문서는 `.agents/skills`를 읽는다고 하지 않는다.
checked: 2026-12-27
---
# Skills 위치와 읽기(Claude Code)

> 한 줄 요약: Claude Code 문서 「Extend Claude with skills」. 스킬을 읽는 자리와 우선순위, 스킬 단위 링크를 따라가는 규칙이 있다.

## 출처
- 저자·기관: Anthropic, Claude Code 문서 「Extend Claude with skills」(code.claude.com/docs/en/skills.md). 쪽 날짜 표시는 없다.
- 읽은 곳: 쪽 앞부분(머리말 ~ 「Remove a skill」: 「Choose where skills load」, 「Load skills in monorepos and subdirectories」, 「Resolve skills that share a name」, 「Edit a skill during a session」 등)을 원문으로 읽었다(2026-12-27). 그 뒤(설정, 고급 사용, 문제 해결 등)는 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 표준(머리말): Claude Code 스킬은 여러 도구에서 쓰는 Agent Skills 공개 표준을 따르고, 호출 제어 등을 더한다.
2. 자리(「Choose where skills load」): 기업 관리, 개인 `~/.claude/skills/<이름>/SKILL.md`, 프로젝트 `.claude/skills/<이름>/SKILL.md`, 하위 폴더 `<subdir>/.claude/skills/…`, 플러그인 `<plugin>/skills/…`.
3. 링크(같은 절 「Symlinked folders」): 기업·개인·프로젝트 자리의 `<이름>` 항목은 다른 곳 폴더를 가리키는 링크일 수 있다. 대상의 SKILL.md를 읽고, 여러 자리가 같은 대상을 가리켜도 한 번만 올린다. `.claude/skills` 폴더 전체를 링크로 두는 방식은 이 부분에 나오지 않는다.
4. `.agents/skills`처럼 도구 중립 자리를 읽는다는 말은 읽은 부분에 없다.
5. 하위 폴더(「Load skills in monorepos…」): 시작한 폴더와 그 위 저장소 뿌리까지의 `.claude/skills/`를 읽는다. 아래 폴더의 스킬은 그 폴더의 파일을 처음 읽거나 고칠 때 올린다.
6. 이름이 겹치면(「Resolve skills that share a name」): 기업 > 개인 > 프로젝트.
7. 바뀐 스킬(「Edit a skill during a session」): 스킬 폴더의 파일 변경을 지켜보고 그 세션 안에 반영한다. 새 스킬이 안 보이면 `/reload-skills`.

## 어디에 쓸까
- aind ADR-0009(스킬 원본은 `.agents/skills`, Claude Code에는 스킬마다 링크), CleverAIFox/vault#167
