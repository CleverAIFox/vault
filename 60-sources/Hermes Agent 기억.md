---
type: source
created: 2026-12-26
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://hermesagent.com/docs/user-guide/features/memory
creator: ["Nous Research"]
claim: Hermes Agent의 기억은 ~/.hermes/memories/의 MEMORY.md(2,200자)와 USER.md(1,375자) 두 파일이며, 세션 시작 때 시스템 프롬프트에 고정 사본으로 들어가고 글자 수 한도를 넘으면 쓰기가 오류로 막힌다.
checked: 2026-12-26
---
# Hermes Agent 기억

> 한 줄 요약: Hermes Agent의 「Persistent Memory」 문서. 기억 파일 둘, 글자 수 한도, 기억과 Skill의 분업을 적었다.

## 출처
- 저자·기관: Nous Research, Hermes Agent 문서 「Persistent Memory」(User Guide › Features). 판·날짜 표시 없음.
- 읽은 곳: https://hermesagent.com/docs/user-guide/features/memory (2026-12-26). 「How It Works」, 「How Memory Appears in the System Prompt」, 「Memory Tool Actions」 앞뒤의 기억 안 되는 경우와 한도 초과 안내를 읽음. 외부 기억 제공자, 학습 여정(journey) 절은 원문 못 읽음.
- 원고(Skills 운영, 2026-12-21)가 근거로 적은 다섯 주소에는 이 쪽이 없다. 원고 5번의 "Hermes의 기억(MEMORY.md 등)"을 확인하려고 따로 읽었다.

## 핵심
1. 기억은 두 파일이다. `MEMORY.md`는 에이전트의 노트(환경 사실, 규칙, 배운 것)로 2,200자(약 800토큰), `USER.md`는 사용자 정보로 1,375자(약 500토큰)까지다. 둘 다 `~/.hermes/memories/`에 있다(「How It Works」).
2. 세션 시작 때 고정 사본으로 시스템 프롬프트에 들어가고, 에이전트가 memory 도구로 더하고 고치고 지운다. 한도를 넘는 쓰기는 오류를 돌려주고, 에이전트가 같은 턴에 항목을 합치거나 지워 자리를 만든다(「How It Works」).
3. 반복 작업을 돌 때마다 필요한 위치 정보는 기억 항목보다 Skill이 나은 경우가 많다고 한다. Skill은 관련 있을 때만 읽혀 2,200자 예산을 다투지 않기 때문이다. 한도를 넘은 쓰기가 재사용할 절차나 참고 자료면, 전문을 `skill_manage`로 Skill에 저장하고 기억에는 "Release checklist: see skill release-checklist" 같은 짧은 가리킴만 남기라고 안내한다(「Memory Tool Actions」 앞뒤, 한도 초과 안내).

## 내 생각
- 2,200자 한도와 고정 사본 구조를 보면 Hermes 기억은 작업용 메모다. 오래 남길 지식은 vault 노트로 올려야 정본이 된다는 원고 5번의 결정과 맞는다(결정 자체는 사용자 몫이다).
- Claude Code의 자동 기억도 `MEMORY.md`라는 색인 파일을 쓰지만 한도(200줄 또는 25KB)와 위치가 다르다([[Claude Code AGENTS.md 읽기(Anthropic)]]). 두 도구의 기억은 서로 읽지 않는다(추정).

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]
- [[Hermes Agent Skills]]
