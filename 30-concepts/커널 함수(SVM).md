---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["SVM 커널"]
en_label: "kernel function"
definition: "SVC 쌍대 문제의 행렬 원소 Q_ij = y_i y_j K(x_i, x_j)에 쓰이는 함수 K(x_i, x_j) = φ(x_i)^T φ(x_j)다. 이 쌍대 표현은 훈련 벡터가 함수 φ로 더 높은(무한일 수도 있는) 차원의 공간에 암묵적으로 사상됨을 보여 준다."
scope_note: "scikit-learn이 제공하는 커널 함수는 linear, polynomial, rbf, sigmoid이며 kernel 매개변수로 고른다(1.4.6 Kernel functions)."
broader_generic: ["[[함수(수학)]]"]
derives_from: ["[[scikit-learn 사용자 안내서(scikit-learn)]]"]
---
# 커널 함수(SVM)

> 한 줄 요약: SVM에서 훈련 벡터를 높은 차원 공간에 암묵적으로 사상한 뒤의 내적을 주는 함수다.

## 정의
- SVC 쌍대 문제의 행렬 원소 Q_ij = y_i y_j K(x_i, x_j)에 쓰이는 함수 K(x_i, x_j) = φ(x_i)^T φ(x_j)다. 이 쌍대 표현은 훈련 벡터가 함수 φ로 더 높은(무한일 수도 있는) 차원의 공간에 암묵적으로 사상됨을 보여 준다. [[scikit-learn 사용자 안내서(scikit-learn)]]의 「1.4.7 Mathematical formulation (SVC)」 항목을 우리말로 옮겼다(https://scikit-learn.org/stable/modules/svm.html#svc).

## 헷갈리는 것·비교
- scikit-learn이 제공하는 커널 함수는 linear, polynomial, rbf, sigmoid이며 kernel 매개변수로 고른다(1.4.6 Kernel functions).

## 관계
- 상위(종류): [[함수(수학)]]. 정의 견줌: 정의의 상위어가 수식으로 정의한 「함수 K」다.

## 키워드 출처
- vault#36 교안 키워드 `kernel-function-svm`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
