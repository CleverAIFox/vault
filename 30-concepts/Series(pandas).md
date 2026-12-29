---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["pandas Series", "시리즈(pandas)"]
en_label: "Series"
definition: "정수, 문자열, 부동소수점 수, Python 객체 등 어떤 자료형이든 담을 수 있는, 레이블이 붙은 1차원 배열이다. 축 레이블들을 모아 인덱스라고 부른다."
scope_note: "pandas.Series API 페이지는 Series 사이의 연산이 길이가 달라도 인덱스 값에 맞춰 정렬된다고 적는다."
broader_generic: ["[[배열]]"]
prerequisites: ["[[인덱스(pandas)]]"]
related: ["[[ndarray]]", "[[데이터 결합(pandas)]]", "[[pandas 자료형]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# Series(pandas)

> 한 줄 요약: 값마다 레이블(인덱스)이 붙은 pandas의 1차원 배열.

## 정의
- 정수, 문자열, 부동소수점 수, Python 객체 등 어떤 자료형이든 담을 수 있는, 레이블이 붙은 1차원 배열이다. 축 레이블들을 모아 인덱스라고 부른다. [[pandas 문서(pandas)]]의 「Intro to data structures — Series」 항목을 우리말로 옮겼다(https://pandas.pydata.org/docs/user_guide/dsintro.html#series).

## 헷갈리는 것·비교
- pandas.Series API 페이지는 Series 사이의 연산이 길이가 달라도 인덱스 값에 맞춰 정렬된다고 적는다.

## 관계
- 먼저 알 것: [[인덱스(pandas)]]. 자료: 인용문이 Series의 축 레이블들을 모아 인덱스라고 부른다고 적는다.
- 관련: [[ndarray]]. 자료: pandas.Series API 페이지가 Series를 축 레이블이 붙은 1차원 ndarray(One-dimensional ndarray with axis labels)라고 적는다.
- 이것을 먼저 알아야 하는 것: [[함수 적용(pandas)]]. 자료: 인용이 함수가 작용하는 대상으로 「an entire DataFrame or Series」를 든다.
- 상위(종류): [[배열]]. 정의 견줌: 정의가 「…1차원 배열이다」로 끝나 상위어가 배열이다.
- 관련: [[데이터 결합(pandas)]]. 자료: 8.2절이 결합 대상을 pandas 객체(Series, DataFrame)로 둔다.
- 관련: [[pandas 자료형]]. 자료: dtypes 절이 자료형의 단위를 Series나 DataFrame의 열 하나로 둔다.

## 키워드 출처
- vault#36 교안 키워드 `series`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
