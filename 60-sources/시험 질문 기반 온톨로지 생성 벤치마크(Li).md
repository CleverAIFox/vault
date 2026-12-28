---
type: source
created: 2026-12-28
area: [methods, quality]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2609.26029
creator: ["Jiayi Li", "Ziyuan Wang", "Daniel Garijo", "María Poveda-Villalón"]
claim: 시험 질문으로 온톨로지를 만들게 한 LLM 9개는 질문에 나온 용어는 꽤 되찾았지만(용어 F1 59.1~66.5%) 속성, 위계, 공리는 약했고(위계 닫힘 F1 평균 16.7%, 질문에 필요한 공리를 모두 갖춘 비율 2.1%), 심사 전 원고다.
checked: 2026-12-28
---
# 시험 질문 기반 온톨로지 생성 벤치마크(Li)

> 한 줄 요약: competency questions에서 온톨로지를 만드는 LLM을 재는 벤치마크 CQ4OE다. LLM은 질문에 적힌 용어는 잘 찾지만 관계와 위계를 만드는 데는 약했다. 심사 전 원고다.

## 출처
- 저자·기관: Jiayi Li, Ziyuan Wang, Daniel Garijo, María Poveda-Villalón(Universidad Politécnica de Madrid, Ontology Engineering Group)
- 원제: CQ4OE: A benchmark for assessing LLM-assisted ontology generation from competency questions
- 판: arXiv v1(2026-09-22)뿐이다. 학회·학술지 표시가 없다(심사 전).
- 읽은 곳: arXiv HTML 본문(2026-12-28). 그림 2, 3은 그림이라 값을 읽지 못했다.

## 핵심
1. 방법: 공개 온톨로지 6개(Wine, AWO, ODRL, SAREF4WATR, VGO, SWO)와 그 질문을 썼다. 용어 과제(CQ2Term)는 질문 99개, 온톨로지 과제(CQ2Onto)는 질문 118개다. 정답 연결은 온톨로지 공학 배경의 주석자 한 명이 만들고 전문가 두 명이 모두 검토했다(118개 가운데 17개를 고침).
2. LLM 9개를 온도 0으로 돌렸다. 온톨로지 과제는 한 번에 만들기, 되풀이, 다중 에이전트 세 방식이다.
3. 용어: 전체 용어 F1 59.1~66.5%. 되찾은 비율(recovery)은 클래스 67.1%, 속성 55.2%로 속성이 낮다.
4. 구조: 클래스 F1 평균 59.7%, 속성 F1 평균 31.8%, 위계 닫힘(closure) F1 평균 16.7%. 질문마다 필요한 공리를 모두 갖춘 비율(Axioms-Full)은 2.1%다.
5. 다중 에이전트가 공리 평균을 18.3%에서 24.2%로 올렸지만 위계 닫힘은 거의 그대로였다. 저자들은 모델이 충분한 하위 관계 사슬을 거의 만들지 못한다고 적는다.
6. 한계(6절): 모든 점수가 용어 맞추기에 기대 그 오류가 번진다. 복잡한 표현은 점수에서 뺐다. 공개 온톨로지라 사전 학습 자료에 들어 있을 수 있다.

## 이 논문이 말하지 않는 것
- 한국어나 용어집 기반의 개념 노트를 재지 않았다. vault에서 모델이 채운 관계가 몇 %나 틀릴지는 이 논문으로 말할 수 없다. vault의 관계 표본 검사가 그 값을 잰다.

## 어디에 쓸까
- [[온톨로지 품질 개선(시험 질문 먼저)]]: 모델이 채운 관계를 따로 검사해야 하는 근거. 심사 전이라 이것만으로 결정을 받치지 않는다.
- vault#214
