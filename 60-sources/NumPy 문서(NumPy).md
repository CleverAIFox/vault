---
type: source
created: 2026-12-28
area: ["computing", "math"]
subject: ["ccs/mathematics-of-computing", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://numpy.org/doc/stable/
creator: ["NumPy Developers"]
claim: "NumPy 공식 문서로, ndarray, 자료형 객체, 유니버설 함수 같은 NumPy의 기본 구조와 함수를 정의한다."
checked: 2026-12-28
---
# NumPy 문서(NumPy)

> 한 줄 요약: NumPy 공식 문서로, ndarray, 자료형 객체, 유니버설 함수 같은 NumPy의 기본 구조와 함수를 정의한다.

## 출처
- NumPy v2.5 Manual, © Copyright 2008-2026, NumPy Developers
- 읽은 곳: glossary.html, reference/ufuncs.html, reference/arrays.ndarray.html, reference/arrays.dtypes.html, reference/generated/numpy.transpose.html (2026-12-28)

## 핵심
1. Universal functions (ufunc)(https://numpy.org/doc/stable/reference/ufuncs.html#universal-functions-ufunc): ndarray에 원소별로 작용하며 배열 브로드캐스팅, 형 변환 등 여러 표준 기능을 지원하는 NumPy 함수다. 정해진 수의 입력을 받아 정해진 수의 출력을 내는 함수를 벡터화해 감싼 것이다.
2. Data type objects (dtype)(https://numpy.org/doc/stable/reference/arrays.dtypes.html#data-type-objects-dtype): 배열 원소 하나에 해당하는 고정 크기 메모리 블록의 바이트를 어떻게 해석할지 기술하는 numpy.dtype 클래스의 인스턴스다.
3. The N-dimensional array (ndarray)(https://numpy.org/doc/stable/reference/arrays.ndarray.html#the-n-dimensional-array-ndarray): 같은 형과 크기의 원소를 담는, 보통 크기가 고정된 다차원 컨테이너다. 차원 수와 원소 수는 각 차원의 크기를 나타내는 음이 아닌 정수 N개의 튜플(shape)로 정해진다.
4. stride(https://numpy.org/doc/stable/glossary.html#term-stride): 1차원인 물리 메모리에서 주어진 인덱스를 메모리 주소에 대응시키는 장치다. N차원 배열의 strides 속성은 원소 N개의 튜플이며, 축 n에서 인덱스를 하나 늘리면 주소에 a.strides[n] 바이트를 더한다.
5. numpy.transpose(https://numpy.org/doc/stable/reference/generated/numpy.transpose.html#numpy-transpose): 배열의 축 순서를 바꾼 배열을 돌려주는 NumPy 연산이다. 2차원 배열에서는 표준 행렬 전치이고, n차원 배열에서는 axes로 준 순서대로 축을 바꾸며 axes가 없으면 축 순서를 뒤집는다.
6. numpy.cov(https://numpy.org/doc/stable/reference/generated/numpy.cov.html#numpy.cov): 두 변수가 함께 변하는 정도를 나타내는 값이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[유니버설 함수]], [[자료형 객체(NumPy)]], [[ndarray]], [[스트라이드(NumPy)]], [[전치(NumPy)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[공분산]]
