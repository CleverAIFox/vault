---
type: source
created: 2026-12-28
area: ["computing", "math", "quality"]
subject: ["ccs/computing-methodologies", "ccs/mathematics-of-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://developers.google.com/machine-learning/glossary
creator: ["Google for Developers"]
claim: "기계학습 용어의 뜻을 항목별로 정의한다."
checked: 2026-12-28
---
# 머신러닝 용어집(Google)

> 한 줄 요약: 기계학습 용어의 뜻을 항목별로 정의한다.

## 출처
- Machine Learning Glossary, Google for Developers, Last updated 2026-12-11 UTC
- 읽은 곳: https://developers.google.com/machine-learning/glossary (2026-12-28)

## 핵심
1. overfitting(https://developers.google.com/machine-learning/glossary#overfitting): 모델이 훈련 데이터에 너무 가깝게 들어맞아 새 데이터에서 올바른 예측을 하지 못하게 되도록 모델을 만드는 것이다.
2. classification threshold(https://developers.google.com/machine-learning/glossary#classification-threshold): 이진 분류에서 로지스틱 회귀 모델의 원시 출력을 양성 클래스나 음성 클래스 예측으로 바꾸는 0과 1 사이의 수로, 모델 훈련이 아니라 사람이 고르는 값이다.
3. regularization(https://developers.google.com/machine-learning/glossary#regularization): 과대적합을 줄이는 모든 장치다. 모델 복잡도에 매기는 벌점으로 정의하기도 한다.
4. linear regression(https://developers.google.com/machine-learning/glossary#linear-regression): 선형 모델이면서 예측이 부동소수점 값인 기계학습 모델이다.
5. AUC (Area under the ROC curve)(https://developers.google.com/machine-learning/glossary#auc-area-under-the-roc-curve): 이진 분류 모델이 양성 클래스와 음성 클래스를 가려내는 능력을 나타내는 0.0과 1.0 사이의 수로, 1.0에 가까울수록 클래스를 잘 가른다.
6. dropout regularization(https://developers.google.com/machine-learning/glossary#dropout-regularization): 신경망 학습에 쓰는 규제의 한 형태로, 경사 단계 한 번마다 네트워크 층의 유닛 가운데 정해진 수를 무작위로 골라 뺀다.
7. early stopping(https://developers.google.com/machine-learning/glossary#early-stopping): 훈련 손실이 다 줄기 전에 훈련을 끝내는 규제 방법으로, 검증 데이터셋의 손실이 늘기 시작할 때, 곧 일반화 성능이 나빠질 때 일부러 훈련을 멈춘다.
8. softmax(https://developers.google.com/machine-learning/glossary#softmax): 다중 클래스 분류 모델에서 가능한 각 클래스의 확률을 정하는 함수로, 그 확률들의 합은 정확히 1.0이다.
9. sigmoid function(https://developers.google.com/machine-learning/glossary#sigmoid-function): 입력값을 보통 0~1이나 -1~+1 같은 제한된 범위로 눌러 담는 수학 함수다.
10. cross-entropy(https://developers.google.com/machine-learning/glossary#cross-entropy): 로그 손실을 다중 클래스 분류 문제로 일반화한 것으로, 두 확률 분포의 차이를 수치로 나타낸다.
11. binary classification(https://developers.google.com/machine-learning/glossary#binary-classification): 서로 배타적인 두 클래스, 곧 양성 클래스와 음성 클래스 가운데 하나를 예측하는 분류 과제다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[과대적합]], [[분류 임계값]], [[규제(기계학습)]], [[선형 회귀]], [[ROC-AUC]], [[드롭아웃]], [[조기 종료]], [[소프트맥스 함수]], [[시그모이드 함수]], [[교차 엔트로피]], [[이진 분류]]
