---
type: source
created: 2026-12-27
area: [quality]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2401.07702
creator: ["Christopher Davis", "Andrew Caines", "Øistein Andersen", "Shiva Taslimipoor", "Helen Yannakoudakis", "Zheng Yuan", "Christopher Bryant", "Marek Rei", "Paula Buttery"]
claim: 언어 모델을 프롬프트로 써서 영어 학습자 글을 교정하면, 유창성 교정 기준(JFLEG)에서는 지도 학습 최고 모델에 가깝지만 최소 수정 기준(FCE, CoNLL-14)에서는 크게 못 미친다. 저자들은 언어 모델이 아직 유창성 다시 쓰기 쪽으로 치우쳤을 수 있다고 본다.
checked: 2026-12-27
---
# 영어 학습자 문법 교정 프롬프팅(Davis)

> 한 줄 요약: 상용·오픈 언어 모델 10개를 여러 프롬프트로 영어 학습자 문장의 문법 교정에 써 본 비교. 최소 수정 기준에서는 지도 학습 모델이 여전히 낫다.

## 출처
- 저자: Christopher Davis, Andrew Caines, Øistein Andersen, Shiva Taslimipoor, Helen Yannakoudakis, Zheng Yuan, Christopher Bryant, Marek Rei, Paula Buttery
- 실린 곳: Findings of ACL 2024. DOI 10.18653/v1/2024.findings-acl.711. arXiv 2401.07702(v1 2024-01-15, v2 2025-04-06). CC BY 4.0.
- 읽은 곳: arXiv HTML v2 본문 전체(2026-12-27). 그림 1~3은 그림이라 읽지 못했다.

## 핵심
1. 과제: 영어 학습자 글의 최소 수정 문법 교정. 「원문의 표현과 낱말 선택에 될 수 있는 한 가깝게」 문법 오류만 고친다.
2. 모델: 상용 3개(GPT-3.5 Turbo 0613, GPT-4 0613, Cohere Command), 오픈 7개(OPT-IML-Max-30B, Llama-2-70B-chat, Stable Beluga 2, Falcon-40B-Instruct, Flan-T5-XXL, BLOOMZ-7B1, InstructPalmyra-20B). Dolly-v2-12B는 모든 프롬프트에서 성능이 낮아 뺐다(부록 D).
3. 프롬프트: 영(0)샷 11개 가운데 7개를 남기고, 좋은 3개로 1~4샷을 만들었다. 「Make minimal changes …」처럼 최소 수정을 요구한다. temperature 0.1.
4. 결과(시험 세트): FCE·CoNLL-14에서 언어 모델은 지도 학습 최고 성능에 크게 못 미친다. 예: GPT-3.5 Turbo는 FCE F0.5 0.442, CoNLL-14 0.572이고, 지도 학습 모델은 FCE 0.626, CoNLL-14 0.696(Zhou 외 2023). JFLEG(유창성 기준)에서는 GPT-3.5 Turbo GLEU 0.625로 최고 0.647에 가깝다.
5. 정밀도·재현율(FCE 개발 세트): GPT-3.5 Turbo 0.398/0.504, GPT-4 0.473/0.477. 작은 모델 넷은 정밀도 쪽, 큰 모델은 균형이다.
6. 잘하는 것과 못하는 것: 철자, 빠진 관사, 주어·동사 일치, 명사 수는 잘 고치고, 명사·동사 바꾸기와 「기타」 유형은 못 한다.
7. 결론: 「LLMs are still biased towards fluency rewrites as has been shown in previous work」일 수 있다고 쓴다. 윤리 절은 방언 형태를 「오류」로 과잉 교정할 수 있다고 적는다.
8. 한계 절: 프롬프트 탐색 공간이 열려 있어 가장 좋은 조합을 찾았다고 결론 내릴 수 없다.

## 이 논문이 말하지 않는 것
- 이 논문의 결과는 「언어 모델이 필요 이상으로 고친다」를 직접 재지 않는다. 고친 횟수를 정답과 견준 숫자는 본문·부록 어디에도 없다. 과잉 교정(over-correct)이라는 말은 앞선 연구(Coyne 외 2023, Fang 외 2023)를 소개하는 관련 연구 절과 윤리 절에만 나온다.
- 영어만 다룬다. 한국어 맞춤법 교정에 같은 경향이 있는지는 이 논문으로 말할 수 없다.

## 어디에 쓸까
- CleverAIFox/ptah ADR-0002(가사는 분석기와 모델이 고치고 코드가 막는다)의 「언어 모델은 필요 이상으로 고치는 경향」. 이 논문은 간접 근거(최소 수정 기준에서 약하고, 앞선 연구가 과잉 교정을 보고했다)로만 쓸 수 있다.
- 앞서 쓰던 Wu 외(2023, arXiv 2303.13648, 심사 전) 자료 노트를 대신한다(vault#188). 그 자료 노트는 사용자 승인으로 지웠다.
- #172
