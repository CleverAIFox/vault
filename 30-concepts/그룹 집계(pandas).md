---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["group-by aggregation"]
en_label: "aggregation (pandas group by)"
definition: "데이터를 기준에 따라 그룹으로 나누고 함수를 적용해 결과를 합치는 pandas의 group by 과정에서, 적용 단계에 그룹마다 요약 통계량을 계산하는 연산이다."
no_broader: "정의의 상위어 「연산」에 해당하는 개념 노트가 없다. group by 과정(split-apply-combine)의 부분이지만 그 과정의 노트가 없다."
related: ["[[리샘플링(pandas)]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# 그룹 집계(pandas)

> 한 줄 요약: 그룹별 합계나 평균처럼 그룹마다 값 하나로 줄여 계산하는 것.

## 정의
- 데이터를 기준에 따라 그룹으로 나누고 함수를 적용해 결과를 합치는 pandas의 group by 과정에서, 적용 단계에 그룹마다 요약 통계량을 계산하는 연산이다. [[pandas 문서(pandas)]]의 「Group by: split-apply-combine」 항목을 우리말로 옮겼다(https://pandas.pydata.org/docs/user_guide/groupby.html#group-by-split-apply-combine).

## 헷갈리는 것·비교
- 같은 적용 단계의 변환(transformation)은 인덱스가 같은 객체를 돌려주고, 필터(filtration)는 그룹을 버린다.

## 관계
- 관련: [[리샘플링(pandas)]]. 자료: pandas 문서가 resample()을 시간 기반 groupby라고 적는다.
- 상위 없음: 정의의 상위어 「연산」에 해당하는 개념 노트가 없다. group by 과정(split-apply-combine)의 부분이지만 그 과정의 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `groupby-aggregation`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
