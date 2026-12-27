---
type: source
created: 2026-12-24
area: [methods]
subject: [ccs/information-systems, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2505.00039
creator: ["Hudson de Martim"]
claim: 평면 텍스트 검색은 법의 위계·시점·인과 구조를 보지 못해 시대착오적 답을 내므로, 추상 Work와 판이 붙은 Expression을 나누고 개정 행위를 노드로 둔 그래프로 시점 검색, 위계 영향 분석, 출처 재구성을 결정론적으로 할 수 있다.
checked: 2026-12-24
---
# 법령 시점 Graph RAG(de Martim)

> 한 줄 요약: 법령 RAG가 "그날 유효했던 판"을 정확히 찾게 하려고, 조문 판과 개정 사건을 그래프로 둔 SAT-Graph RAG.

## 출처
- 저자·기관: Hudson de Martim(Federal Senate of Brazil). An Ontology-Driven Graph RAG for Legal Norms: A Structural, Temporal, and Deterministic Approach. arXiv 2505.00039 v5(2025-09-11). 게재: Frontiers in Artificial Intelligence and Applications(IOS Press, 2025-12-02), DOI 10.3233/FAIA251598. 게재판 부제는 "A Hierarchical, Temporal, and Deterministic Approach"다. 읽은 판은 arXiv v5다.

## 핵심
1. 문제: 평면 텍스트 검색은 법의 위계(편·장·조), 상호 참조, 개정·폐지·통합에 따른 변천을 보지 못해 시대착오적 답을 낸다(1절).
2. LRMoo에서 영감을 받은 모델로 추상 법적 Work와 판이 붙은 Expression을 나눈다. 새 시점의 상태는 바뀌지 않은 구성요소의 판(CTV)을 재사용하는 집합으로 만든다. 개정 행위(Action)를 노드로 둬 변경 원인을 질의할 수 있다.
3. 계획기가 이끄는 질의로 시점 검색, 위계 영향 분석, 감사 가능한 출처 재구성을 결정론적으로 처리한다. 사례는 브라질 헌법이다.

## 내 생각
- "바뀌지 않은 조문은 새 판을 만들지 않고 재사용"은 [[규범 버전]]의 "바뀐 조문만 새 Expression"과 같다. maat에서 바뀐 쌍만 다시 판정하는 근거와도 맞는다(ADR-0007).
- 이 논문은 Work/Expression으로 쓰고, 같은 저자의 [[조문 단위 시점 버전 모델(de Martim)]]은 시간 판을 Work로 둔다. 두 논문의 용어가 어긋나므로 인용할 때 어느 쪽인지 밝힌다.

## 어디에 쓸까
- [[규범 버전]]
