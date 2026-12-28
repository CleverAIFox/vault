---
type: source
created: 2026-12-28
area: ["computing", "construction", "math"]
subject: ["ccs/computing-methodologies", "ccs/mathematics-of-computing", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://scikit-learn.org/stable/user_guide.html
creator: ["scikit-learn developers"]
claim: "scikit-learn의 추정기와 도구가 무엇을 하고 어떻게 쓰는지 주제별로 설명한다."
checked: 2026-12-28
---
# scikit-learn 사용자 안내서(scikit-learn)

> 한 줄 요약: scikit-learn의 추정기와 도구가 무엇을 하고 어떻게 쓰는지 주제별로 설명한다.

## 출처
- scikit-learn 1.10.0 documentation, User Guide
- 읽은 곳: modules/compose.html, modules/cross_validation.html, modules/ensemble.html, modules/density.html, modules/classification_threshold.html (2026-12-28)

## 핵심
1. 8.1.1. Pipeline: chaining estimators(https://scikit-learn.org/stable/modules/compose.html#pipeline): 여러 추정기를 하나로 잇는 scikit-learn 도구로, 특성 선택·정규화·분류처럼 데이터 처리에 정해진 단계 순서가 있을 때 쓴다.
2. 3.1.2.2.1. Stratified K-fold(https://scikit-learn.org/stable/modules/cross_validation.html#stratified-k-fold): 층화된 폴드를 돌려주는 k-겹 교차검증의 변형으로, 각 세트가 목표 클래스별 표본을 전체 집합과 거의 같은 비율로 담는다.
3. 1.11.2.1. Random Forests(https://scikit-learn.org/stable/modules/ensemble.html#random-forests): 훈련 세트에서 복원 추출(뽑은 항목을 다시 후보에 넣으며 뽑기)로 뽑은 표본이다.
4. 1.11.4. Voting Classifier(https://scikit-learn.org/stable/modules/ensemble.html#voting-classifier): 개념이 서로 다른 기계학습 분류기들을 묶어 다수결이나 예측 확률의 평균(소프트 보팅)으로 클래스 레이블을 예측하는 앙상블 분류기다.
5. 2.8.2. Kernel Density Estimation(https://scikit-learn.org/stable/modules/density.html#kernel-density): 점들 x_1…x_N 각각에 대역폭 h로 조절되는 양의 함수인 커널 K를 두고, 점 y에서의 밀도 추정값을 ρ_K(y) = Σ K(y − x_i; h)로 구하는 밀도 추정 기법이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[파이프라인(scikit-learn)]], [[층화 k-겹 교차검증]], [[부트스트랩 표본]], [[보팅 분류기]], [[커널 밀도 추정]]
