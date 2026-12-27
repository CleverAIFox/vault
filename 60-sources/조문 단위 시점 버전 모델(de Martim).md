---
type: source
created: 2026-12-24
area: [methods]
subject: [ccs/information-systems, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2506.07853
creator: ["Hudson de Martim"]
claim: LRMoo를 바탕으로 법 규범의 변천을 조문(구성요소) 단위의 버전 사슬과 개정 사건으로 모델링하면, 법 텍스트의 어느 부분이든 특정 날짜의 모습을 결정론적으로 재구성할 수 있다.
checked: 2026-12-24
---
# 조문 단위 시점 버전 모델(de Martim)

> 한 줄 요약: 브라질 헌법을 예로, 조문 단위로 시점별 판을 쌓고 개정 사건을 따로 기록해 "그날의 조문"을 정확히 복원하는 모델.

## 출처
- 저자·기관: Hudson de Martim(Federal Senate of Brazil). Modeling the Diachronic Evolution of Legal Norms: An LRMoo-Based, Component-Level, Event-Centric Approach to Legal Knowledge Graphs. arXiv 2506.07853 v5(2026-06-05). 심사 전. 게재판은 못 찾음(2026-12-26, arXiv·Crossref 검색).
- 연도: 2025(arXiv 2506.07853 첫 판)

## 핵심
1. 규범의 변천을 버전이 붙은 F1 Work의 사슬로 본다. 언어와 무관한 시간 판(Temporal Version, TV)은 각각 별개의 Work이고, 그 단일 언어 실현(Language Version, LV)은 F2 Expression이다(초록).
2. 같은 모델을 조문 같은 내부 구성요소에 재귀적으로 적용한다. 구성요소 개념과 구성요소 버전의 위계를 나란히 둔다(5절).
3. 개정 과정은 사건 중심으로 모델링한다. 개정 법령의 어느 조항이 피개정 법령에 어떤 효과를 냈는지 추적하고, 각 판의 효력(validity)과 적용(applicability)을 사건에서 끌어낸다(5절).

## 절별 요약
- 동기: 브라질 1988년 헌법은 100번 넘게 개정됐고, LLM은 과거 특정 날짜의 헌법 문구를 자주 틀리게 가져온다(1절).
- 후속 과제: 전체 OWL 온톨로지 공개(CIDOC CRM, LRMoo와 정렬) 등.

## 내 생각
- 시점별 판을 **새 Work**로 두는 점이 [[Akoma Ntoso]](개정판 = Expression)와 다르다. LRMoo(F1 Work, F2 Expression)는 IFLA LRM의 객체 지향판인데, 2017 LRM 본문은 "개정된 텍스트는 같은 Work의 새 Expression"이라고 한다([[IFLA LRM]]). [[규범 버전]]은 Akoma Ntoso·LRM 쪽을 따르고, 이 차이는 관련 노트에 적어 둔다.
- 효력과 적용을 사건에서 끌어낸다는 설계는 maat ADR-0007의 "날짜 셋(공포·시행·적용)을 따로 저장"과 맞는다.

## 어디에 쓸까
- [[규범 버전]]
- [[공포·시행·적용과 부칙]]
