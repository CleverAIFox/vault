---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/mathematics-of-computing"]
tags: []
alt_labels: ["array set operations", "NumPy 집합 연산"]
en_label: "array set operations (NumPy)"
definition: "1차원 ndarray에 대해 NumPy가 제공하는 기본 집합 연산이다. 자주 쓰는 numpy.unique는 배열의 고유값을 정렬해 돌려준다."
scope_note: "McKinney 3판 표 4.7의 함수(unique, intersect1d, union1d, in1d, setdiff1d, setxor1d)에 한정한다. NumPy 공식 문서의 Set routines 쪽(https://numpy.org/doc/stable/reference/routines.set.html)은 같은 계열 함수 목록을 두며 정의 문장은 없다."
broader_generic: ["[[연산(프로그래밍)]]"]
related: ["[[ndarray]]"]
derives_from: ["[[Python for Data Analysis 3판(McKinney)]]"]
---
# 배열 집합 연산(NumPy)

> 한 줄 요약: 1차원 NumPy 배열을 집합처럼 다루는 연산 묶음이다.

## 정의
- 1차원 ndarray에 대해 NumPy가 제공하는 기본 집합 연산이다. 자주 쓰는 numpy.unique는 배열의 고유값을 정렬해 돌려준다. [[Python for Data Analysis 3판(McKinney)]]의 「4.4 Unique and Other Set Logic; Table 4.7 Array set operations」 설명에서 정리함(https://wesmckinney.com/book/numpy-basics.html#numpy_algos_sets).

## 관계
- 관련: [[ndarray]]. 정의 견줌: 정의가 연산 대상을 1차원 ndarray로 둔다.
- 상위(종류): [[연산(프로그래밍)]]. 정의 견줌: 정의가 「…NumPy가 제공하는 기본 집합 연산이다」로 끝나 상위어가 연산이다.

## 헷갈리는 것·비교
- McKinney 3판 표 4.7의 함수(unique, intersect1d, union1d, in1d, setdiff1d, setxor1d)에 한정한다. NumPy 공식 문서의 Set routines 쪽(https://numpy.org/doc/stable/reference/routines.set.html)은 같은 계열 함수 목록을 두며 정의 문장은 없다.
- numpy.unique는 순수 Python의 sorted(set(...))와 달리 흔히 더 빠르고 Python 리스트가 아닌 NumPy 배열을 돌려준다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `array-set-operation`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
