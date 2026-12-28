---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["StratifiedKFold", "stratified k-fold"]
en_label: "stratified k-fold"
definition: "층화된 폴드를 돌려주는 k-겹 교차검증의 변형으로, 각 세트가 목표 클래스별 표본을 전체 집합과 거의 같은 비율로 담는다."
broader_generic: ["[[k-겹 교차검증]]"]
prerequisites: ["[[표본(기계학습)]]"]
derives_from: ["[[scikit-learn 사용자 안내서(scikit-learn)]]"]
---
# 층화 k-겹 교차검증

> 한 줄 요약: 클래스 비율을 폴드마다 고르게 맞춘 k-겹 교차검증이다.

## 정의
- 층화된 폴드를 돌려주는 k-겹 교차검증의 변형으로, 각 세트가 목표 클래스별 표본을 전체 집합과 거의 같은 비율로 담는다. [[scikit-learn 사용자 안내서(scikit-learn)]]의 「3.1.2.2.1. Stratified K-fold」 항목을 우리말로 옮겼다(https://scikit-learn.org/stable/modules/cross_validation.html#stratified-k-fold).

## 관계
- 상위(종류): [[k-겹 교차검증]]. 자료: 정의가 'a variation of K-fold'라고 적는다.
- 먼저 알 것: [[표본(기계학습)]]. 정의 견줌: 정의가 클래스별 표본의 비율로 폴드를 설명한다.

## 키워드 출처
- vault#36 교안 키워드 `stratified-k-fold`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
