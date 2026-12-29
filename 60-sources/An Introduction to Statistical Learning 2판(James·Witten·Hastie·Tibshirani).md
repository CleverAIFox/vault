---
type: source
created: 2026-12-29
area: ["computing", "math"]
subject: ["ccs/computing-methodologies", "ccs/mathematics-of-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: book
url: https://www.statlearning.com/
creator: ["Gareth James", "Daniela Witten", "Trevor Hastie", "Robert Tibshirani"]
claim: "ISLR은 회귀·분류, 재표본 방법, 모형 선택 같은 통계 학습의 기본 방법을 R 예제와 함께 설명한다."
checked: 2026-12-29
---
# An Introduction to Statistical Learning 2판(James·Witten·Hastie·Tibshirani)

> 한 줄 요약: ISLR은 회귀·분류, 재표본 방법, 모형 선택 같은 통계 학습의 기본 방법을 R 예제와 함께 설명한다.

## 출처
- Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, An Introduction to Statistical Learning with Applications in R, 2nd ed., Springer, 2021(2023년 6월 정정판 PDF)
- 읽은 곳: 저자 사이트 https://www.statlearning.com/ 의 「Download the PDFs here」 링크에서 받은 PDF, 2.1.5절(28쪽), 3.1.1절(62쪽), 4.3.5절, 5.1.1절(198쪽), 2026-12-29 (2026-12-29 읽음)
- 무료 공개: 저자들이 statlearning.com에서 2판 PDF를 무료로 내려받게 한다.

## 핵심
1. 3.1.1 Estimating the Coefficients (p.62)(https://www.statlearning.com/): 관측값마다 관측된 반응값과 모델이 예측한 반응값의 차이(잔차)를 제곱해 모두 더한 값이다.
2. 2.1.5 Regression Versus Classification Problems (p.28)(https://www.statlearning.com/): 반응(예측 대상)이 정량 변수인 통계 학습 문제다. 반응이 정성(범주형) 변수인 분류 문제와 대비되나, 그 구별이 늘 뚜렷하지는 않다.
3. 2.1.5 Regression Versus Classification Problems (p.28)(https://www.statlearning.com/): 수치 값을 갖는 변수다. 사람의 나이·키·소득, 집값, 주가가 그 예다. 정성(범주형) 변수와 대비된다.
4. 5.1.1 The Validation Set Approach (p.198)(https://www.statlearning.com/): 통계 학습 방법의 시험 오차를 추정하는 방법으로, 가진 관측값을 무작위로 학습 세트와 검증 세트(홀드아웃 세트) 둘로 나누어 학습 세트로 모델을 적합하고, 그 모델로 검증 세트의 반응을 예측해 얻은 검증 세트 오차율을 시험 오차율의 추정값으로 삼는다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 5단계, 미룬 키워드).
- [[잔차제곱합]], [[회귀 문제]], [[정량 변수]], [[검증 세트 방법]]
