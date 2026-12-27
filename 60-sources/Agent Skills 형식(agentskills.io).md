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
url: https://agentskills.io
creator: ["Agent Skills 프로젝트(agentskills/agentskills)"]
claim: Agent Skill은 SKILL.md(이름·설명 머리 정보와 지시)를 담은 폴더이고, 에이전트는 시작 때 이름과 설명만 읽다가 작업이 설명과 맞을 때 본문을 읽는다. 그래서 특정 작업에만 필요한 절차를 늘 읽는 지침과 따로 둘 수 있다.
checked: 2026-12-26
---
# Agent Skills 형식(agentskills.io)

> 한 줄 요약: 여러 에이전트가 함께 쓰는 Skill 형식(SKILL.md 폴더)의 공식 사이트. 형식, 점진적 공개(필요할 때만 본문을 읽음), Skill 작성 요령을 적었다.

## 출처
- 저자·기관: Agent Skills 프로젝트(GitHub agentskills/agentskills). 개요 쪽은 이 형식을 Anthropic이 처음 만들어 공개 표준으로 내놓았다고 적는다.
- 판·날짜: 표시 없음. 사이트가 판 번호를 붙이지 않는다.
- 읽은 곳: 2026-12-26에 사이트의 마크다운 판을 받아 읽음.
  - 개요 https://agentskills.io (= /home.md): 전부
  - 명세 https://agentskills.io/specification.md: 「Directory structure」, 「SKILL.md format」의 머리 정보 표와 name·description 절, 「Progressive disclosure」
  - 작성 요령 https://agentskills.io/skill-creation/best-practices.md: 전부
  - 클라이언트 구현 안내 https://agentskills.io/client-implementation/adding-skills-support.md: 「Where to scan」 절만
- 나머지 쪽(빠른 시작, 설명 최적화, 평가, 스크립트 쓰기, 클라이언트 목록)은 원문 못 읽음.

## 핵심
1. Skill은 `SKILL.md`가 든 폴더다. `SKILL.md`는 YAML 머리 정보(필수: `name`, `description`) 뒤에 마크다운 지시를 쓴다. `scripts/`, `references/`, `assets/`는 선택이다(명세 「Directory structure」, 「SKILL.md format」).
2. 점진적 공개 세 단계: 시작 때 모든 Skill의 `name`·`description`(약 100토큰)만 읽고, 작업이 설명과 맞으면 `SKILL.md` 본문(5000토큰 미만 권장)을 읽고, 딸린 파일은 필요할 때만 읽는다. 본문은 500줄 아래로 두라고 한다(명세 「Progressive disclosure」, 개요 「How do Agent Skills work?」).
3. 개요는 Skill이 주는 것으로 "Repeatable workflows: Turn multi-step tasks into consistent, auditable procedures."를 든다(개요 「Why Agent Skills?」).

## 절별 요약
| 쪽·절 | 내용(요약) |
| --- | --- |
| 명세, `name` | 1~64자, 소문자·숫자·하이픈만, 하이픈으로 시작·끝 금지, `--` 금지, 부모 폴더 이름과 같아야 한다 |
| 명세, `description` | 1~1024자. 무엇을 하는지와 언제 쓰는지를 함께 적는다 |
| 작성 요령, 「Start from real expertise」 | 일반 지식만으로 LLM에게 Skill을 짓게 하면 막연한 절차가 나온다. 실제 작업을 에이전트와 끝낸 뒤 잘 된 단계, 사람이 바로잡은 곳, 입출력 형식, 준 맥락을 뽑아 Skill로 만든다 |
| 작성 요령, 「Refine with real execution」 | 첫 초안은 대개 고쳐야 한다. 실제 작업에 돌려 보고 결과를 모두 되먹인다 |
| 작성 요령, 「Add what the agent lacks」 | 각 내용에 "이 지시가 없으면 에이전트가 틀릴까?"를 묻고 아니면 뺀다. 에이전트가 Skill 없이도 작업을 잘하면 그 Skill은 값을 더하지 않을 수 있다 |
| 작성 요령, 「Design coherent units」 | 함수처럼 한 덩어리 일을 맡긴다. 너무 좁으면 한 작업에 여러 Skill이 뜨고, 너무 넓으면 정확히 뜨기 어렵다 |
| 작성 요령, 「Gotchas sections」 | 에이전트가 틀려 사람이 바로잡은 것을 gotchas 절에 더하는 것이 가장 직접적인 개선이라고 한다 |
| 작성 요령, 「Bundling reusable scripts」 | 실행 기록에서 에이전트가 매번 같은 논리를 새로 짠다면, 시험한 스크립트를 한 번 써서 Skill의 `scripts/`에 넣으라는 신호라고 한다 |
| 클라이언트 구현, 「Where to scan」 | 프로젝트(`<project>/.agents/skills/`)와 사용자(`~/.agents/skills/`) 두 범위를 본다. `.agents/skills/`는 도구 간 공유에 널리 쓰이는 관례이고, 명세 자체는 Skill 폴더의 위치를 정하지 않는다(폴더 안의 내용만 정한다) |

## 내 생각
- 「Skills 넣을 곳과 만드는 때」의 표에서 "특정 작업에서만 필요한 절차는 Skill"은 점진적 공개 구조와 맞는다. 늘 읽는 지침(AGENTS.md)에 넣으면 모든 작업이 그 비용을 낸다.
- 작성 요령은 "실제 작업에서 뽑아라", "없어도 잘하면 값이 없다"까지만 말한다. "세 번 반복하면 만든다"는 숫자는 이 사이트에 없다.
- 이 사이트는 반복 논리를 Skill 폴더 안의 `scripts/`에 넣으라고 한다. 원고는 기계적 단계를 just 레시피·저장소 스크립트에 두고 Skill은 부르기만 하라고 한다. 위치가 다를 뿐 "판단 없는 단계는 코드로"라는 방향은 같다.

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]
- [[Hermes Agent Skills]]
