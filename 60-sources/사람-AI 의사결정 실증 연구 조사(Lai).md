---
type: source
created: 2026-12-28
area: ["quality", "design"]
subject: ["ccs/human-centered-computing"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2112.11471
creator: ["Vivian Lai", "Chacha Chen", "Q. Vera Liao", "Alison Smith-Renner", "Chenhao Tan"]
claim: "사람-AI 의사결정에 관한 경험적 사람 대상 연구 100편 남짓을 결정 과제, AI 모델과 AI 지원 요소, 평가 지표의 세 측면에서 정리한 결과, 저자들은 연구 결과를 일반화할 공통 틀이 없다고 보고 과제 특성·지원 요소의 설계 공간·평가 지표의 공통 틀을 만들 것을 권한다."
checked: 2026-12-28
---
# 사람-AI 의사결정 실증 연구 조사(Lai)

> 한 줄 요약: 사람-AI 의사결정 실험 연구의 설계 선택(과제, AI 지원 요소, 평가 지표)을 분류하고 현재 경향, 빈틈, 권고를 정리한 문헌 조사다.

## 출처
- 서지: Vivian Lai, Chacha Chen, Q. Vera Liao, Alison Smith-Renner, Chenhao Tan, Towards a Science of Human-AI Decision Making: A Survey of Empirical Studies, arXiv:2112.11471v1, 2021-12-21 (36쪽). 심사 받은 판: Vivian Lai, Chacha Chen, Alison Smith-Renner, Q. Vera Liao, Chenhao Tan, Towards a Science of Human-AI Decision Making: An Overview of Design Space in Empirical Human-Subject Studies, Proceedings of the 2023 ACM Conference on Fairness, Accountability, and Transparency (FAccT '23), 1369–1385쪽, 2023, doi:10.1145/3593013.3594087
- 읽은 곳: https://arxiv.org/pdf/2112.11471 (v1, 36쪽, 본문 1~6절 전체. 참고문헌은 읽지 않음). FAccT 2023 게재판은 읽지 못했다(아래 주의).

## 핵심
1. 방법(2절): 2018~2021년 CHI, CSCW, FAccT, IUI, EMNLP, ACL, NAACL 발표집을 훑고 참고문헌과 인용 논문으로 넓혔다. 첫 검색 130편 남짓에서 범위 밖을 빼고 80편 남짓을 코딩했다. 평가형 사람 대상 연구이고 결정 과제를 다루는 논문만 넣었다.
2. 과제 특성(3.2절): 결과 일반화를 따질 축으로 위험, 필요한 전문성, 주관성, 모방(emulation) 대 발견(discovery)의 넷을 제안한다. 전문성이 필요한 과제가 많은데도 전문가가 연구 대상인 경우는 드물다고 적는다(3.3절).
3. AI 지원 요소(4.2절, 그림 2, 표 3): 예측, 예측에 관한 정보(불확실성, 국소 특성 중요도, 규칙, 예시, 반사실, 자연어 설명), 모델에 관한 정보(성능, 전역 특성 중요도, 문서화, 학습 자료), 그 밖의 시스템 요소(작업 흐름, 사용자 주도권)의 넷으로 나눈다. 사용자가 모델보다 먼저 예측하게 하는 흐름은 작업 흐름 개입으로 분류한다(4.2.4절).
4. 평가 지표(5절, 표 4·5): 결정 과제에 대한 평가(효능, 효율, 만족)와 AI에 대한 평가(이해, 신뢰와 의존, 공정성, 만족)로 나누고 각각 주관·객관 지표로 가른다. 과의존은 모델이 틀릴 때 모델에 기대는 것, 과소의존은 모델이 맞을 때 기대지 않는 것으로 적는다(5.2절).
5. 빈틈(5.3절): 신뢰(태도)와 의존(행동)은 다른 구성 개념인데 섞어 주장하는 연구가 있고, 직접 만든 설문 문항을 검증 없이 쓰며 공개하지 않는 경우가 많다.
6. 권고(6절): 반복 연구와 메타분석, 연구 자료 공개, 공통 틀 개발, AI와 HCI 공동체의 협력을 권한다.

## 주의
- 심사 받은 판이 있다: FAccT 2023, doi:10.1145/3593013.3594087, 1369–1385쪽. 제목이 「An Overview of Design Space in Empirical Human-Subject Studies」로 바뀌었고 저자 순서도 다르다(Crossref·OpenAlex 확인). 게재판은 ACM 쪽이 자동 받기를 거부해 읽지 못했다. 이 노트는 arXiv v1 기준이다.
- 원문 안에서 조사한 논문 수가 초록·6절은 100편 넘게, 2절 방법은 80편 남짓으로 다르다.

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#50, AI 의견과 사람 판단의 순서·비교 화면)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
