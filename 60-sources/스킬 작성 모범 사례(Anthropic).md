---
type: source
created: 2026-12-29
area: [configuration, construction]
subject: [ccs/computing-methodologies, ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
creator: ["Anthropic"]
claim: Claude 스킬의 SKILL.md 머리 정보에는 name(64자 이하, 소문자·숫자·하이픈)과 description(1,024자 이하, 무엇을 하고 언제 쓰는지를 3인칭으로)이 필요하다. 본문은 500줄 안으로 두고 더 길면 SKILL.md에서 한 단계로 이어지는 파일로 나누며, 긴 문서를 쓰기 전에 평가를 먼저 만든다.
checked: 2026-12-29
---
# 스킬 작성 모범 사례(Anthropic)

> 한 줄 요약: Claude가 찾아 쓸 수 있는 스킬을 쓰는 형식과 방법을 적은 Anthropic 공식 문서다. vault#229에 따라 스킬 형식과 쓰는 법의 근거로만 쓰고, 스킬의 효과 근거로는 쓰지 않는다.

## 출처
- 기관: Anthropic(Claude Platform Docs)
- 원제: Skill authoring best practices
- 읽은 곳: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices (2026-12-29, 페이지 전체를 받아 읽음)

## 핵심
1. 시작할 때는 모든 스킬의 메타데이터(name과 description)만 미리 읽고, SKILL.md는 스킬이 관련될 때, 다른 파일은 필요할 때만 읽는다. 그래도 읽은 SKILL.md의 토큰은 대화 기록과 다른 맥락과 경쟁하므로 짧게 쓴다(「Concise is key」).
2. 지시의 구체성은 작업이 얼마나 깨지기 쉽고 다양한지에 맞춘다. 여러 방법이 맞으면 글로 된 지시(자유도 높음)를, 순서를 꼭 지켜야 하는 작업이면 정해진 스크립트(자유도 낮음)를 준다(「Set appropriate degrees of freedom」).
3. 스킬의 효과는 바탕 모델에 달렸으므로 쓸 모델 모두로 시험한다(「Test with all models you plan to use」).
4. SKILL.md 머리 정보에는 name과 description 두 필드가 필요하다. name은 64자 이하이고 소문자, 숫자, 하이픈만 쓰며 XML 태그와 예약어(anthropic, claude)를 넣지 않는다. description은 비어 있지 않고 1,024자 이하이며 XML 태그를 넣지 않고, 스킬이 무엇을 하는지와 언제 쓰는지를 적는다(「Skill structure」).
5. description은 시스템 프롬프트에 들어가므로 늘 3인칭으로 쓴다. Claude는 100개가 넘을 수 있는 스킬 가운데 description으로 고른다(「Writing effective descriptions」).
6. SKILL.md 본문은 500줄 안으로 두고, 넘으면 파일을 나눈다. 참조 파일은 SKILL.md에서 바로 한 단계로 잇고, 100줄이 넘는 참조 파일은 맨 위에 목차를 둔다(「Progressive disclosure patterns」, 「Avoid deeply nested references」).
7. 긴 문서를 쓰기 전에 평가를 먼저 만든다. 스킬이 상상한 문제가 아니라 실제 문제를 풀게 하려는 것이다. 문서는 평가를 스킬 효과를 재는 기준으로 보며, 평가를 돌리는 내장 방법은 아직 없다고 적는다(「Build evaluations first」).
8. 결정적인 작업은 Claude에게 코드를 만들게 하기보다 스크립트를 쓰게 하고, 스크립트는 오류 조건을 스스로 처리한다(「Runtime environment」, 「Solve, don't defer」).

## 쓰는 범위
- 스킬의 형식과 쓰는 법에만 쓴다. 스킬이 에이전트 성능을 얼마나 높이는지의 근거로는 쓰지 않는다(vault#229, aind#115). 효과의 근거는 [[에이전트 스킬 효과 벤치마크(SkillsBench)]] 같은 심사 받은 논문과 aind의 스킬 시험 결과다.
- 근거로 쓰기 전에 최신본을 다시 읽고 `checked`를 고친다(이 저장소의 규칙이고 원문의 말이 아니다).

## 어디에 쓸까
- aind `docs/guides/skills.md`(스킬 6단계)와 aind#115의 형식 근거(vault#229).
- [[Agent Skills 형식(agentskills.io)]]과 함께 본다.
