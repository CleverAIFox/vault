---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
en_label: "resampling (pandas)"
definition: "빈도 변환(예: 초 단위 데이터를 5분 단위 데이터로 바꾸기) 중에 pandas가 수행하는 연산이다. resample()은 시간 기반 groupby 뒤에 각 그룹에 축약 메서드를 적용한다."
broader_generic: ["[[연산(프로그래밍)]]"]
related: ["[[그룹 집계(pandas)]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# 리샘플링(pandas)

> 한 줄 요약: 데이터의 시간 빈도를 바꾸는 pandas 연산이다.

## 정의
- 빈도 변환(예: 초 단위 데이터를 5분 단위 데이터로 바꾸기) 중에 pandas가 수행하는 연산이다. resample()은 시간 기반 groupby 뒤에 각 그룹에 축약 메서드를 적용한다. [[pandas 문서(pandas)]]의 「User Guide > Time series > Resampling」 항목을 우리말로 옮겼다(https://pandas.pydata.org/docs/user_guide/timeseries.html#resampling).

## 헷갈리는 것·비교
- 통계의 재표집(부트스트랩 등)과는 다른 뜻이다.

## 관계
- 관련: [[그룹 집계(pandas)]]. 자료: pandas 문서가 resample()을 시간 기반 groupby라고 적는다.
- 상위(종류): [[연산(프로그래밍)]]. 정의 견줌: 정의가 「…pandas가 수행하는 연산이다」로 끝나 상위어가 연산이다.

## 키워드 출처
- vault#36 교안 키워드 `resampling`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
