---
type: concept
created: 2026-12-28
area: ["computing", "math"]
subject: ["ccs/mathematics-of-computing"]
tags: []
alt_labels: ["numpy.transpose"]
en_label: "transpose"
definition: "배열의 축 순서를 바꾼 배열을 돌려주는 NumPy 연산이다. 2차원 배열에서는 표준 행렬 전치이고, n차원 배열에서는 axes로 준 순서대로 축을 바꾸며 axes가 없으면 축 순서를 뒤집는다."
scope_note: "1차원 배열에서는 원래 배열을 바꾸지 않은 뷰를 돌려준다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「NumPy 연산」(배열 연산)에 해당하는 노트가 없다. 연산자 노트는 구문 요소라 다르다."
prerequisites: ["[[ndarray]]"]
derives_from: ["[[NumPy 문서(NumPy)]]"]
---
# 전치(NumPy)

> 한 줄 요약: 배열의 축(2차원이면 행과 열)을 바꾸는 연산.

## 정의
- 배열의 축 순서를 바꾼 배열을 돌려주는 NumPy 연산이다. 2차원 배열에서는 표준 행렬 전치이고, n차원 배열에서는 axes로 준 순서대로 축을 바꾸며 axes가 없으면 축 순서를 뒤집는다. [[NumPy 문서(NumPy)]]의 「numpy.transpose」 항목을 우리말로 옮겼다(https://numpy.org/doc/stable/reference/generated/numpy.transpose.html#numpy-transpose).

## 헷갈리는 것·비교
- 1차원 배열에서는 원래 배열을 바꾸지 않은 뷰를 돌려준다.

## 관계
- 먼저 알 것: [[ndarray]]. 자료: numpy.transpose 페이지가 배열의 축을 바꾼 배열을 돌려준다고 적는다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「NumPy 연산」(배열 연산)에 해당하는 노트가 없다. 연산자 노트는 구문 요소라 다르다.

## 키워드 출처
- vault#36 교안 키워드 `transpose`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
