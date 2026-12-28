---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["pandas Index", "pandas.Index"]
en_label: "Index"
definition: "인덱싱과 정렬(alignment)에 쓰는 불변 시퀀스로, 모든 pandas 객체의 축 레이블을 저장하는 기본 객체다."
broader_generic: ["[[시퀀스]]"]
related: ["[[시간 관련 개념(pandas)]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# 인덱스(pandas)

> 한 줄 요약: pandas 객체의 행·열 레이블을 담는 불변 객체.

## 정의
- 인덱싱과 정렬(alignment)에 쓰는 불변 시퀀스로, 모든 pandas 객체의 축 레이블을 저장하는 기본 객체다. [[pandas 문서(pandas)]]의 「pandas.Index」 항목을 우리말로 옮겼다(https://pandas.pydata.org/docs/reference/api/pandas.Index.html#pandas.Index).

## 헷갈리는 것·비교
- 데이터베이스 인덱스(빠른 검색용 관계), Git 인덱스(스테이징 영역)와는 다른 개념이다.

## 관계
- 상위(종류): [[시퀀스]]. 자료: 인용문이 Index를 불변 시퀀스(Immutable sequence)라고 정의한다.
- 이것을 먼저 알아야 하는 것: [[Series(pandas)]]. 자료: 인용문이 Series의 축 레이블들을 모아 인덱스라고 부른다고 적는다.
- 이것을 먼저 알아야 하는 것: [[라벨·위치 기반 선택(pandas)]]. 자료: 같은 절이 .loc의 입력 5를 「a label of the index」로 해석한다고 적어 라벨은 인덱스의 라벨이다.
- 관련: [[시간 관련 개념(pandas)]]. 자료: 같은 쪽이 'Timestamp and Period can serve as an index. Lists of Timestamp and Period are automatically coerced to DatetimeIndex'라고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `pandas-index`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
