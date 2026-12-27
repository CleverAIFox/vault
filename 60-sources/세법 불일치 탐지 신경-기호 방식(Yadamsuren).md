---
type: source
created: 2026-12-27
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2511.11954
creator: ["Borchuluun Yadamsuren", "Steven Keith Platt", "Miguel Diaz"]
claim: 미국 세법 제121조의 알려진 불일치 하나를 두고, GPT-4o 프롬프트만으로는 세 방식 중 하나에서만 찾았지만 LLM이 만든 Prolog 규칙은 결정적이고 같은 결과를 되풀이해 불일치를 찾았다. 조문 하나와 불일치 한 종류만 시험했다.
checked: 2026-12-27
---
# 세법 불일치 탐지 신경-기호 방식(Yadamsuren)

> 한 줄 요약: LLM으로 세법 조문을 Prolog 규칙으로 옮기고, 그 규칙으로 조문 안의 불일치를 결정적으로 찾았다. LLM만 쓴 것보다 재현성이 나았지만 조문 하나만 시험했다. 심사 전 원고다.

## 출처
- 저자·기관: Borchuluun Yadamsuren, Steven Keith Platt, Miguel Diaz(Laboratory for Applied Artificial Intelligence)
- 원제: LLM-Assisted Formalization Enables Deterministic Detection of Statutory Inconsistency in the Internal Revenue Code
- 판: arXiv v1(2025-11-15). 29쪽. 같은 저자(Yadamsuren·Platt·Diaz)의 학술지 논문 「LLM-assisted formalization for deterministic detection of statutory inconsistency in tax l…」(Artificial Intelligence and Law, 2026-07-10, DOI 10.1007/s10506-026-09525-6)가 있다(2026-12-27, 보조 에이전트가 Crossref·학회 쪽으로 확인). 제목이 달라 같은 논문의 실린 판인지 확인 필요. 확인되기 전에는 심사 전으로 둔다.
- 읽은 곳: 초록 쪽과 arXiv PDF(29쪽)에서 뽑은 본문을 읽었다(2026-12-27). 초록, 문제 정의(8쪽), 방법(9~11쪽), 한계와 향후 연구(23~24쪽)를 확인했다. 부록의 Prolog 코드는 옮기지 않는다.

## 핵심
1. 문제: 제121조(주거 양도차익 공제)에서 부부 한쪽만 요건을 채울 때 (b)와 (c)가 어느 한도를 쓰느냐에 따라 다른 결과를 낸다. 정답은 Lawsky가 밝힌 알려진 불일치 하나다(8쪽). 지금은 IRS 규칙으로 풀렸다(4쪽 각주).
2. LLM만(초록): GPT-4o는 자연어 프롬프트든 Prolog를 덧붙인 프롬프트든 세 방식 중 하나에서만 불일치를 찾았다(33%). 규칙 반영도는 자연어 100%, Prolog 덧붙임 66%.
3. 규칙과 함께(초록): GPT-4o로 Prolog 규칙을 만들고 GPT-5로 다듬은 모델은 결정적이고 같은 결과를 되풀이하며 불일치 구간을 찾았다.
4. 사람: 법률 전문가가 정확도를 보며 프롬프트를 고쳤고, 채점도 한 사람이 했다. 저자는 이것이 편향을 넣었을 수 있다고 쓴다(10쪽, 23쪽).
5. 한계(23~24쪽): 세법 조문 하나와 불일치 한 종류만 시험했다. GPT-4o·GPT-5만 썼다. ChatGPT 웹 화면으로 시험해 온도 등을 정하지 못했다. 저자는 하위 장 전체나 다른 조문으로 넓히는 것, 알려진 불일치를 확인하는 데서 모르는 불일치를 찾는 것으로 가는 것을 앞으로 할 일로 든다.

## 내 생각
- 같은 점: maat도 「분명하면 규칙, 애매하면 AI」(maat ADR-0009)로 규칙과 LLM을 함께 쓴다. 결정적 규칙이 재현성을 준다는 점이 맞는다.
- 다른 점: 이 연구는 조문 하나 안의 불일치이고, 이미 아는 답 하나로 확인했다. maat는 조례와 상위법 사이의 불일치이고, 정답을 모르는 수천 쌍을 다룬다. 조문 하나만 본 한계는 maat가 규범 그래프(ADR-0008)로 연결 조문을 끝까지 따라가는 이유와 같은 방향이다.
- 시험이 1건이라 효과 크기의 근거로는 쓰지 않는다.

## 어디에 쓸까
- 조문 하나만 시험했다. maat 설계의 근거가 아니라 선행 사례로만 쓴다(vault#181).
- maat ADR-0009(규칙과 AI 나눠 맡기), CleverAIFox/maat#75
