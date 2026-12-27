---
type: source
created: 2026-12-24
area: [quality, methods]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2605.25186
creator: ["Julius Vernie", "Matthias Grabmair"]
claim: 같은 법 조문을 여러 LLM이 형식화하면 구조가 대부분 맞아도 개별 사안에서 결론이 자주 갈리며, 구조 정렬 정도는 행동 차이를 예측하지 못한다. SAT 풀이로 결론이 갈리는 경계 사례를 찾아 전문가가 볼 수 있는 사실관계로 바꿀 수 있다.
checked: 2026-12-24
---
# 법 조문 형식화 비교(Vernie)

> 한 줄 요약: 조문을 논리식으로 바꾼 결과들을 "구조"가 아니라 "개별 사안에서 내리는 결론"으로 비교하는 방법. 구조가 비슷해도 결론은 갈린다.

## 출처
- 저자·기관: Julius Vernie, Matthias Grabmair(Technical University of Munich). By Their Fruits You Will Know Them: Comparing Formalizations of Law by the Decisions They Encode. arXiv 2605.25186 v2(2026-09-17). 실린 판(2026-12-27, 보조 에이전트가 Crossref·학회 쪽으로 확인): Proceedings of EMNLP 2026(본 학회), 45830~45855쪽, https://aclanthology.org/2026.emnlp-main.2011/ . 실린 판 본문은 읽지 않았다.

## 핵심
1. 방법: 같은 조문의 형식화들을 노드 단위로 짝짓고, 쌍마다 공통 인터페이스를 만든 뒤, SAT 솔버로 두 형식화가 다른 결론을 내는 경계 사례를 모두 찾는다. 고른 사례는 법률가가 볼 수 있는 구체적 사실관계로 풀어 쓴다.
2. 적용: EU 조문 10개를 최신 LLM 9개가 형식화했다. 구조 정렬은 행동 차이를 예측하지 못했다. 구조 대부분이 맞는 형식화끼리도 많은 사안에서 결론이 달랐다.
3. 풀어 쓴 사례에서 질적으로 다른 불일치 유형이 나왔고, 그중에는 법 주석서의 실제 논쟁과 같은 불일치도 있었다.

## 절별 요약
- 한계: 노드 짝짓기를 LLM이 하므로 그 정확성은 보장하지 못한다. 각 LLM에 조문 본문만 주고 주변 규제 맥락은 주지 않았다.

## 내 생각
- maat의 "자연어 조문 → 구조화 규범" 단계(ADR-0003)를 평가할 방법이다. 구조 일치율이 아니라 결론이 갈리는 사안을 세야 한다.
- 형식화끼리 갈리는 경계 사례 중 일부는 법 해석의 실제 논쟁이다. 이런 곳은 해석 분기 후보다([[maat 판단 보류와 재시도 정책]]).

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
- [[규범 충돌 해소 계산(Olson)]]
- 보존(2026-12-27 조사, 지금 기대는 노트·ADR 없음). 꺼내 볼 때: maat 판정자의 평가 세트를 설계할 때(CleverAIFox/maat#75 판례 20개 채점 뒤).
