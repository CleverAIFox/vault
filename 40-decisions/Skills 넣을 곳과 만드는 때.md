---
type: decision
created: 2026-12-26
area: [configuration, process]
subject: [ccs/software-and-its-engineering]
tags: []
status: accepted
derives_from: ["[[Claude Code AGENTS.md 읽기(Anthropic)]]", "[[Agent Skills 형식(agentskills.io)]]", "[[AGENTS.md 형식(agents.md)]]", "[[저장소 지침 파일의 효과(Gloaguen)]]", "[[Hermes Agent Skills]]", "[[Hermes Agent 맥락 파일]]", "[[Hermes Agent 기억]]", "[[에이전트 스킬 효과 벤치마크(SkillsBench)]]", "[[경험에서 만든 스킬의 전이(SkillEvolBench)]]", "[[자가 진화 스킬 라이브러리의 표류(Zhang)]]", "[[자가 진화 에이전트의 잘못된 진화(Shao)]]"]
supersedes: []
---
# Skills 넣을 곳과 만드는 때

> 한 줄 요약: 에이전트에게 줄 규칙은 기계 검사 → AGENTS.md → Skill → just 레시피·스크립트 순서로 넣을 곳을 묻는다. Skill은 같은 절차를 세 번 반복했거나, 기계로 못 막는 사고가 한 번 났을 때만 만든다. 만들 거리는 aind의 개선 제안함이 제안하고, 사용자가 승인한 뒤, 스킬 없이와 있이 시험해 나아졌을 때만 합친다. 모델이 바뀌면 다시 시험해 효과가 없으면 빼자고 제안한다.

## 맥락
- 사용자가 쓴 원고 「Skills 운영」(2026-12-21, status: accepted)의 1·2·5번이다. 3·4번(정본 위치 `.agents/skills/`, 스킬별 링크, 금지 지침 파일, `aind-` 접두사)은 aind ADR-0009 「Skills 위치와 소유」에 있다. 원고를 나눈 것은 2026-12-25 사용자 지시다(vault#68).
- Claude Code와 Hermes Agent가 같은 저장소에서 일한다. 둘 다 Agent Skills 형식(`SKILL.md`)을 쓰고([[Agent Skills 형식(agentskills.io)]], [[Hermes Agent Skills]]), 둘 다 AGENTS.md를 프로젝트 지침으로 읽는다([[Claude Code AGENTS.md 읽기(Anthropic)]], [[Hermes Agent 맥락 파일]]).
- 아래 세 결정은 원고 그대로다(사용자 결정, 2026-12-21 원고). 근거 자료가 말하는 것은 「근거와 원고의 관계」 절에 따로 적었다. 자료가 말하지 않는 부분은 사용자 결정이다.

## 결정

### 1. 무엇을 어디에 넣나(순서대로 묻는다)
| 질문 | 예 | 넣을 곳 |
| --- | --- | --- |
| 기계가 판별할 수 있나? | 이름 충돌, `.rej` 파일, 커밋 형식 | 훅·CI 검사(막는다) |
| 모든 작업에 늘 적용되나? | 커밋 규칙, 근거 칸 채우기, ship 사용 | AGENTS.md |
| 특정 작업에서만 필요한 판단·순서인가? | 교안 개념을 vault 노트로 옮기기, 스키마 변경 절차 | Skill |
| 판단 없이 기계적으로 도는 단계인가? | 패치 적용, 키 등록 | just 레시피·스크립트(Skill은 그것을 부르기만) |

### 2. Skill을 만드는 때
- 같은 여러 단계 절차를 세 번 반복했다(3의 법칙).
- 또는 에이전트가 순서·판단을 틀려 사고가 한 번 났고, 그것을 기계 검사로 막을 수 없다.
- 둘 다 아니면 만들지 않는다. 미리 만든 빈 Skill은 잔변이다.

### 3. 제안에서 버리기까지(6단계)
사용자 승인(2026-12-27, CleverAIFox/aind#115)으로 이전 판의 "Hermes가 초안을 만들고 사람이 PR로 올린다"를 바꿨다.

| 단계 | 하는 일 | 누가 |
| --- | --- | --- |
| 제안 | aind의 개선 제안함이 저장소들의 이슈, PR, 실패한 검사를 읽고 위 2번 기준(세 번 반복, 기계로 못 막는 사고)에 드는 것을 제안한다. 실제 사례 링크를 붙인다 | 자동 |
| 자리 정하기 | 위 1번 순서로 묻는다. 검사나 스크립트로 되면 그것으로 한다. Skill은 마지막이다 | 자동 |
| 승인 | 만들지 정한다 | 사용자 |
| 시험 | 과제 3개를 Skill 없이, 있이 3번씩 돌린다 | 자동 |
| 합치기 | 나아졌을 때만 합친다. 아니면 까닭을 남기고 버린다 | 자동 |
| 버리기 | 모델이 바뀌면 다시 시험하고, 없어도 같으면 빼자고 제안한다 | 제안은 자동, 결정은 사용자 |

- 합친 Skill의 자리: 한 저장소에만 해당하면 그 저장소 `.agents/skills/`, 모든 저장소에 해당하면 aind 템플릿(`aind-` 접두사). 병합된 Skill이 정본이다.
- Hermes가 `~/.hermes/skills/`에 만든 Skill은 정본이 아니다. 저장소에 들이려면 위 단계를 처음부터 밟는다. Hermes는 저장소를 고치지 못한다. 개선 제안을 Hermes에게 맡길지는 Claude와 비교한 뒤 정한다(aind#115).
- 시험 단계를 두는 까닭: 사람이 다듬은 Skill은 모델·하네스 조합 18개 모두에서 평균 통과율을 높였지만(과제 87개 가운데 13개에서는 낮췄다), 에이전트가 스스로 만든 Skill은 잰 조합 셋 모두에서 스킬 없음보다 낮췄다([[에이전트 스킬 효과 벤치마크(SkillsBench)]]). 경험에서 만든 Skill은 배운 과제에서 나아져도 처음 보는 과제로 잘 옮겨지지 않았다([[경험에서 만든 스킬의 전이(SkillEvolBench)]]). 둘 다 심사 전이다.
- 승인을 사용자에게 두는 까닭: 스스로 바뀌는 에이전트는 기억·도구·작업 흐름이 의도하지 않게 해로운 쪽으로 바뀔 수 있다([[자가 진화 에이전트의 잘못된 진화(Shao)]], ICLR 2026).
- 버리기를 서두르지 않는 까닭: 결과로 스킬을 빼는 규칙은 표류를 막았지만, 적은 시도(20번) 뒤에 더 엄한 문턱(기여 점수 −0.10 대신 0)으로 빼자 활성 스킬이 2개로 무너져 스킬 없음보다 낮아졌다([[자가 진화 스킬 라이브러리의 표류(Zhang)]], 워크숍 논문). 그래서 빼는 것은 제안만 자동이고 결정은 사용자가 한다. 이 연구는 LLM이 쓴 스킬과 벤치마크 하나만 다뤄 사람이 다듬은 Skill에 그대로 옮길 수 없다.
- 시험 과제 3개·3번은 사용자 결정이다. 위 자료 어디에도 이 수가 없다.

같은 원칙이 기억에도 적용된다. Hermes의 기억(MEMORY.md 등)은 작업용이고, 오래 남길 지식은 vault 노트로 올려야 정본이 된다.

## 근거와 원고의 관계
| 원고 | 자료가 말하는 것 | 자료가 말하지 않는 것(사용자 결정) |
| --- | --- | --- |
| 1번, 기계 검사 | Claude Code 문서는 CLAUDE.md와 자동 기억이 맥락일 뿐 강제 설정이 아니라고 하고, 막으려면 PreToolUse 훅을, 정해진 때에 꼭 돌아야 하면 훅을 쓰라고 한다([[Claude Code AGENTS.md 읽기(Anthropic)]]) | CI 검사를 같은 칸에 두는 것, "먼저 묻는다"는 순서 |
| 1번, AGENTS.md | Claude Code 문서는 매 세션 쥐고 있을 사실(빌드 명령, 규칙, 구조, "늘 X를 하라")만 지침 파일에 두라고 한다([[Claude Code AGENTS.md 읽기(Anthropic)]]). agents.md는 커밋·PR 지침 등 새 동료에게 알려 줄 것을 넣으라고 한다([[AGENTS.md 형식(agents.md)]]). 지침 파일은 코딩 에이전트의 성공률을 대체로 높이지 않으면서 추론 비용을 20% 넘게 늘렸고, 저자는 README에 없는 꼭 필요한 지시만 넣으라고 권한다([[저장소 지침 파일의 효과(Gloaguen)]], 심사 전, 파이썬 저장소만) | agents.md는 "늘 적용되는 것만"으로 제한하지 않는다. 그 제한은 원고의 결정이다 |
| 1번, Skill | Claude Code 문서는 여러 단계 절차나 코드 한 부분에만 해당하는 것을 Skill로 옮기라고 한다. Agent Skills는 이름·설명만 먼저 읽고 본문은 작업이 맞을 때 읽는다([[Agent Skills 형식(agentskills.io)]]). Hermes는 기억에 작은 사실을, Skill에 필요할 때 읽을 긴 절차를 둔다([[Hermes Agent Skills]], [[Hermes Agent 기억]]) | — |
| 1번, 레시피·스크립트 | Agent Skills 작성 요령은 에이전트가 매번 같은 논리를 새로 짜면 시험한 스크립트를 Skill의 `scripts/`에 넣으라고 한다 | 스크립트를 Skill 폴더가 아니라 just 레시피·저장소 스크립트에 두고 Skill은 부르기만 하는 것 |
| 2번, 만드는 때 | Agent Skills 작성 요령은 실제 작업에서 뽑으라고 하고, 에이전트가 Skill 없이도 잘하면 값이 없을 수 있다고 한다. 사람이 바로잡은 것을 gotchas로 더하라고 한다 | "세 번"이라는 횟수와 "사고 한 번 + 기계로 못 막음" 조건. 다섯 자료 어디에도 횟수 기준은 없다. 같은 세 번 규칙은 이 저장소 AGENTS.md의 레시피 규칙에도 있다 |
| 3번, Hermes의 Skill | Hermes는 에이전트가 만든 Skill을 `~/.hermes/skills/`(또는 `skills.create_dir`)에 쓰고, 프로젝트 Skill 폴더에는 쓰지 않으며 curator가 프로젝트 Skill을 고치지 않는다. 저장소의 `.agents/skills/`는 `hermes skills trust` 뒤 읽고, 같은 이름이면 프로젝트 Skill이 이긴다([[Hermes Agent Skills]]) | Hermes의 Skill을 정본으로 들이지 않는 것 |
| 3번, 시험·승인·버리기 | 위 3절의 까닭 셋([[에이전트 스킬 효과 벤치마크(SkillsBench)]], [[경험에서 만든 스킬의 전이(SkillEvolBench)]], [[자가 진화 에이전트의 잘못된 진화(Shao)]], [[자가 진화 스킬 라이브러리의 표류(Zhang)]]) | 6단계의 순서, 과제 3개·3번, 개선 제안함이라는 자리 |
| 3번, 기억 | Hermes 기억은 `~/.hermes/memories/`의 MEMORY.md(2,200자)·USER.md(1,375자)이고 세션 시작 때 고정 사본으로 들어간다([[Hermes Agent 기억]]) | 오래 남길 지식은 vault 노트가 정본이라는 것 |

### 자료와 어긋나 보이는 곳
- Hermes 문서는 `~/.hermes/skills/`를 "the primary directory and source of truth"라 부른다. 이 결정은 그 폴더의 Skill을 저장소의 정본으로 보지 않는다. Hermes 안에서 어느 파일을 읽느냐(문서의 뜻)와 저장소에서 무엇을 정본으로 삼느냐(이 결정의 뜻)가 다르므로 충돌은 아니지만, 같은 말을 다르게 쓴다.
- Hermes는 한 번의 바로잡음이나 오류 끝에도 Skill을 만든다(횟수 기준 없음). 원고의 2번 기준보다 문턱이 낮다. 그래서 Hermes가 만든 Skill은 정본으로 들이지 않고, 들이려면 3절의 단계를 밟는다.
- Claude Code는 `.agents/` 아래를 읽지 않는다. 저장소 Skill을 Claude Code가 읽게 하는 스킬별 링크는 aind ADR-0009가 맡는다.

## 결과
- 좋은 점: 규칙마다 넣을 곳이 하나로 정해진다. 늘 읽는 AGENTS.md가 작업별 절차로 불지 않는다. 에이전트가 만든 Skill이 사용자 승인과 시험 없이 정본이 되지 않는다. 효과가 사라진 Skill을 뺄 길이 있다.
- 감수하는 점: Skill 하나를 합치려면 시험(과제 3개 × 없이·있이 × 3번)을 돌려야 한다. 모델이 바뀔 때마다 다시 시험한다.

## 근거 색인
Skills 운영 원고(aind#32)를 나눠 기록한 곳과 근거 자료다(vault#37의 Skills 근거 색인).

| 무엇 | 어디 |
| --- | --- |
| 원고 1·2·5번(넣을 곳, 만드는 때, Hermes 승격 경로. 3절은 2026-12-27 aind#115로 바뀜) | 이 노트 |
| 원고 3·4번(정본 위치, 스킬별 링크, 금지 지침 파일, `aind-` 접두사) | aind `docs/adr/0009-Skills-위치와-소유.md` |
| Skill 형식과 점진적 공개, 작성 요령 | [[Agent Skills 형식(agentskills.io)]] |
| AGENTS.md에 넣을 것 | [[AGENTS.md 형식(agents.md)]] |
| Claude Code가 읽는 지침 파일, 지침·Skill·훅의 구분, 자동 기억 | [[Claude Code AGENTS.md 읽기(Anthropic)]], [[Claude Code 지침 파일 설정(pluginConfigs)]] |
| Hermes의 Skill 폴더, 신뢰, 우선순위, 에이전트가 만든 Skill | [[Hermes Agent Skills]] |
| Hermes가 읽는 맥락 파일 | [[Hermes Agent 맥락 파일]] |
| Hermes 기억 | [[Hermes Agent 기억]] |
| Hermes 설치와 curator 정지 | [[Hermes Agent 설치]], dotfiles ADR-0003 |
