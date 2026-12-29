---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["dtype", "NumPy dtype"]
en_label: "data type object (dtype)"
definition: "배열 원소 하나에 해당하는 고정 크기 메모리 블록의 바이트를 어떻게 해석할지 기술하는 numpy.dtype 클래스의 인스턴스다."
scope_note: "NumPy 용어집 dtype 항목은 이를 ndarray의 (같은 형의) 원소를 기술하는 자료형이라 하고, 바꾸면 배열 내용을 다르게 해석할 수 있다고 적는다."
broader_generic: ["[[객체]]"]
related: ["[[ndarray]]", "[[스트라이드(NumPy)]]", "[[pandas 자료형]]"]
derives_from: ["[[NumPy 문서(NumPy)]]"]
---
# 자료형 객체(NumPy)

> 한 줄 요약: NumPy 배열 원소의 바이트를 어떤 자료로 읽을지 정하는 객체.

## 정의
- 배열 원소 하나에 해당하는 고정 크기 메모리 블록의 바이트를 어떻게 해석할지 기술하는 numpy.dtype 클래스의 인스턴스다. [[NumPy 문서(NumPy)]]의 「Data type objects (dtype)」 항목을 우리말로 옮겼다(https://numpy.org/doc/stable/reference/arrays.dtypes.html#data-type-objects-dtype).

## 헷갈리는 것·비교
- NumPy 용어집 dtype 항목은 이를 ndarray의 (같은 형의) 원소를 기술하는 자료형이라 하고, 바꾸면 배열 내용을 다르게 해석할 수 있다고 적는다.

## 관계
- 상위(종류): [[객체]]. 정의 견줌: 정의가 dtype을 numpy.dtype 클래스의 인스턴스라고 하므로 Python 객체의 한 종류다.
- 관련: [[ndarray]]. 자료: 인용문이 원소의 형은 ndarray마다 하나씩 딸린 dtype 객체가 정한다고 적는다.
- 관련: [[스트라이드(NumPy)]]. 자료: 용어집 stride 항목이 스트라이드는 배열의 dtype과 shape로부터 자동으로 계산된다고 적는다.
- 관련: [[pandas 자료형]]. 자료: dtypes 절이 pandas가 대부분 NumPy의 dtype을 쓴다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `numpy-dtype`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
