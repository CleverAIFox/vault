---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["N차원 배열", "N-dimensional array", "배열(NumPy)"]
en_label: "ndarray (N-dimensional array)"
definition: "같은 형과 크기의 원소를 담는, 보통 크기가 고정된 다차원 컨테이너다. 차원 수와 원소 수는 각 차원의 크기를 나타내는 음이 아닌 정수 N개의 튜플(shape)로 정해진다."
scope_note: "NumPy 용어집은 문서에서 array를 ndarray와 같은 뜻으로 쓴다고 적는다. 원소의 형은 ndarray마다 하나씩 딸린 dtype 객체가 정한다."
broader_generic: ["[[배열]]"]
related: ["[[자료형 객체(NumPy)]]", "[[리스트(Python)]]", "[[Series(pandas)]]", "[[텐서(TensorFlow)]]", "[[배열 집합 연산(NumPy)]]"]
derives_from: ["[[NumPy 문서(NumPy)]]"]
---
# ndarray

> 한 줄 요약: 같은 형의 값을 여러 차원으로 담는 NumPy의 기본 배열.

## 정의
- 같은 형과 크기의 원소를 담는, 보통 크기가 고정된 다차원 컨테이너다. 차원 수와 원소 수는 각 차원의 크기를 나타내는 음이 아닌 정수 N개의 튜플(shape)로 정해진다. [[NumPy 문서(NumPy)]]의 「The N-dimensional array (ndarray)」 항목을 우리말로 옮겼다(https://numpy.org/doc/stable/reference/arrays.ndarray.html#the-n-dimensional-array-ndarray).

## 헷갈리는 것·비교
- NumPy 용어집은 문서에서 array를 ndarray와 같은 뜻으로 쓴다고 적는다. 원소의 형은 ndarray마다 하나씩 딸린 dtype 객체가 정한다.
- 용어집 homogeneous 항목은 Python 리스트와 달리 ndarray의 모든 원소가 같은 형이라고 적는다.

## 관계
- 이것을 먼저 알아야 하는 것: [[스트라이드(NumPy)]]. 자료: 인용문이 N차원 배열의 strides 속성을 설명한다.
- 이것을 먼저 알아야 하는 것: [[유니버설 함수]]. 자료: 인용문이 ufunc를 ndarray에 원소별로 작용하는 함수라고 정의한다.
- 이것을 먼저 알아야 하는 것: [[전치(NumPy)]]. 자료: numpy.transpose 페이지가 배열의 축을 바꾼 배열을 돌려준다고 적는다.
- 관련: [[Series(pandas)]]. 자료: pandas.Series API 페이지가 Series를 축 레이블이 붙은 1차원 ndarray(One-dimensional ndarray with axis labels)라고 적는다.
- 관련: [[리스트(Python)]]. 자료: NumPy 용어집 homogeneous 항목이 ndarray는 Python 리스트와 달리 균질하다고 견준다.
- 관련: [[자료형 객체(NumPy)]]. 자료: 인용문이 원소의 형은 ndarray마다 하나씩 딸린 dtype 객체가 정한다고 적는다.
- 관련: [[텐서(TensorFlow)]]. 자료: TensorFlow 텐서 안내서가 'tensors are (kind of) like np.arrays'라고 적는다.
- 상위(종류): [[배열]]. 자료: NumPy 문서가 ndarray를 N차원 배열이라 부르고 같은 형의 항목을 담는 컨테이너라 적어, 정수 인덱스로 접근하는 항목의 모임인 배열의 한 종류다.
- 관련: [[배열 집합 연산(NumPy)]]. 정의 견줌: 정의가 연산 대상을 1차원 ndarray로 둔다.

## 키워드 출처
- vault#36 교안 키워드 `ndarray`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
