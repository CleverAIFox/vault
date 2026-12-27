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
url: https://agents.md
creator: ["AGENTS.md(Agentic AI Foundation, Linux Foundation)"]
claim: AGENTS.md는 코딩 에이전트에게 줄 맥락과 지시를 담는 필수 필드 없는 마크다운 파일이며, 빌드·테스트 명령, 코드 규칙, 커밋·PR 지침처럼 새 동료에게 알려 줄 것을 넣고, 파일이 여럿이면 편집하는 파일에 가장 가까운 것이 이긴다.
checked: 2026-12-26
---
# AGENTS.md 형식(agents.md)

> 한 줄 요약: AGENTS.md 형식의 공식 사이트. 에이전트용 README로서 무엇을 넣는지, 여러 파일이 있을 때 무엇이 이기는지를 적었다.

## 출처
- 저자·기관: AGENTS.md. 사이트는 이 형식이 OpenAI Codex, Amp, Google Jules, Cursor, Factory 등의 협업에서 나왔고 지금은 Linux Foundation 아래 Agentic AI Foundation이 관리한다고 적는다. 저작권 표시는 "AGENTS.md a Series of LF Projects, LLC".
- 판·날짜: 표시 없음.
- 읽은 곳: https://agents.md 한 쪽 전부(2026-12-26). 사이트가 링크하는 GitHub 저장소와 예시 저장소는 읽지 않았다.

## 핵심
1. AGENTS.md는 "a README for agents"다. README는 사람용으로 짧게 두고, 에이전트에게 필요한 빌드 단계, 테스트, 규칙을 따로 담는다(「Why AGENTS.md?」).
2. 넣을 것의 예: 프로젝트 개요, 빌드·테스트 명령, 코드 규칙, 테스트 지침, 보안 고려 사항. 그리고 커밋 메시지·PR 지침, 보안상 주의점, 배포 단계 등 "anything you'd tell a new teammate"(「How to use AGENTS.md?」 2·3).
3. 필수 필드는 없고 보통 마크다운이다. 지시가 부딪치면 편집하는 파일에 가장 가까운 AGENTS.md가 이기고, 채팅에서 사용자가 준 지시가 모두를 덮는다(FAQ).

## 절별 요약
- 큰 모노레포는 하위 프로젝트마다 AGENTS.md를 두고, 에이전트는 폴더 트리에서 가장 가까운 파일을 읽는다(「How to use」 4).
- 목록에 적은 테스트 명령은 에이전트가 실행해 실패를 고치려 한다고 FAQ가 답한다.
- 쪽 머리에 "used by over 60k open-source projects"라고 적는다(2026-12-26 표시. 수치는 사이트의 주장이다).
- Skill이나 작업별 절차는 다루지 않는다. 늘 읽는 지침과 작업별 지침을 어떻게 나누는지에 대한 말도 없다.

## 내 생각
- 「Skills 넣을 곳과 만드는 때」의 "모든 작업에 늘 적용되나 → AGENTS.md"에서, 원고가 든 예(커밋 규칙, ship 사용)는 이 사이트의 넣을 것 목록(커밋·PR 지침)과 맞는다. "늘 적용되는 것만"이라는 제한은 이 사이트가 아니라 원고의 결정이다.

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]
- [[Hermes Agent 맥락 파일]]
- [[Claude Code AGENTS.md 읽기(Anthropic)]]
