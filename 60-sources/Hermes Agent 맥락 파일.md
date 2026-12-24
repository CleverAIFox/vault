---
type: source
created: 2026-12-23
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
url: https://hermesagent.com/docs/user-guide/features/context-files
creator: ["Nous Research"]
part_of: []
claim: Hermes Agent는 세션마다 프로젝트 맥락 파일을 하나만 읽고, .hermes.md → AGENTS.override.md → AGENTS.md → CLAUDE.md → .cursorrules 순서로 처음 찾은 것을 쓴다.
checked: 2026-12-25
archive:
---
# Hermes Agent 맥락 파일

> 한 줄 요약: Nous Research의 오픈 소스 에이전트 Hermes Agent의 맥락 파일 문서. AGENTS.md가 여러 도구에 공통으로 읽힌다는 근거다.

## 출처
- 저자·기관: Nous Research, Hermes Agent 문서(context files). 저장소 github.com/NousResearch/hermes-agent(README의 라이선스 링크는 MIT, GitHub API의 라이선스 판정은 NOASSERTION). 문서 판·날짜 표시 없음
- 공식 여부: 저장소 README의 「Documentation」 절이 모든 문서가 hermesagent.com/docs에 있다고 안내하고, 「Context Files」로 이 페이지를 링크한다(2026-12-25 확인).

## 핵심 세 줄
1. 프로젝트 맥락 파일은 세션마다 한 종류만 읽고, 우선순위 순서로 처음 찾은 것을 쓴다.
2. 우선순위: .hermes.md → AGENTS.override.md → AGENTS.md → CLAUDE.md → .cursorrules. .hermes.md는 git 최상위까지 거슬러 찾는다.
3. SOUL.md는 에이전트 정체성으로 따로 늘 읽는데, 작업 폴더가 아니라 HERMES_HOME에서만 읽는다.

## 절별 요약
- 같은 페이지의 시작 단계 설명은 순서에서 AGENTS.override.md를 빼고 적어, 우선순위 줄과 조금 다르다. 「확인 필요」.

## 내 생각
- CLAUDE.md를 두면 Hermes도 AGENTS.md를 먼저 읽으므로 문제는 없지만, .hermes.md를 두면 AGENTS.md가 무시된다. 도구별 파일을 두지 않는 aind 방침과 맞는다.

## 어디에 쓸까
- aind ADR-0001(에이전트 규칙 소유 분리)
- [[Hermes Agent 설치]]
- [[Hermes Agent Skills]]
