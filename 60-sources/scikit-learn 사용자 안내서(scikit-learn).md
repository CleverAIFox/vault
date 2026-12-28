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
6. 8.8.1. Cosine similarity(https://scikit-learn.org/stable/modules/metrics.html#cosine-similarity): 벡터들의 L2 정규화 내적이다. 유클리드(L2) 정규화가 벡터를 단위 구 위로 투영하므로, 그 내적이 벡터가 가리키는 점들 사이 각의 코사인이 된다.
7. 1.17.1 Multi-layer Perceptron(https://scikit-learn.org/stable/modules/neural_networks_supervised.html#multi-layer-perceptron): 데이터 세트로 학습해 입력 차원 m에서 출력 차원 o로 가는 함수 f를 배우는 지도 학습 알고리즘이다.
8. 11. Model persistence(https://scikit-learn.org/stable/model_persistence.html#model-persistence): 학습한 scikit-learn 모델을 다시 학습하지 않고 나중에 쓸 수 있도록 영속시켜 두는 일이다.
9. 1.9.2. Multinomial Naive Bayes(https://scikit-learn.org/stable/modules/naive_bayes.html#multinomial-naive-bayes): 학습 표본에 없는 특성을 반영하고 이후 계산에서 확률이 0이 되는 것을 막는 평활 사전값 α를 1로 정한 것이다.
10. 1.4.7 Mathematical formulation (SVC)(https://scikit-learn.org/stable/modules/svm.html#svc): SVC 쌍대 문제의 행렬 원소 Q_ij = y_i y_j K(x_i, x_j)에 쓰이는 함수 K(x_i, x_j) = φ(x_i)^T φ(x_j)다. 이 쌍대 표현은 훈련 벡터가 함수 φ로 더 높은(무한일 수도 있는) 차원의 공간에 암묵적으로 사상됨을 보여 준다.
11. 2.8.2. Kernel Density Estimation(https://scikit-learn.org/stable/modules/density.html#kernel-density-estimation): 커널 밀도 추정에서 평활 매개변수로 작용해, 결과의 편향과 분산 사이의 균형을 조절하는 매개변수다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[파이프라인(scikit-learn)]], [[층화 k-겹 교차검증]], [[부트스트랩 표본]], [[보팅 분류기]], [[커널 밀도 추정]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[코사인 유사도]], [[다층 퍼셉트론]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[모델 저장(scikit-learn)]], [[라플라스 스무딩]], [[커널 함수(SVM)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[대역폭(커널 밀도 추정)]]
