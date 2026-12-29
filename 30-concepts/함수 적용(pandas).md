---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
en_label: "function application (pandas)"
definition: "자기 함수나 다른 라이브러리의 함수를 pandas 객체에 적용하는 일로, 함수가 DataFrame이나 Series 전체, 행이나 열 단위, 원소 단위 가운데 어디에 작용하느냐에 따라 알맞은 메서드가 다르다."
scope_note: "같은 절은 pipe()(표 전체), apply()(행·열 단위), agg()·transform()(집계 API), map()(원소 단위)을 소제목으로 둔다."
no_broader: "정의의 「적용하는 일」은 메서드 호출 하나를 가리켜, 활동들의 집합인 프로세스로 보지 않는다. 다른 상위어도 정의에 없다."
prerequisites: ["[[함수]]", "[[Series(pandas)]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# 함수 적용(pandas)

> 한 줄 요약: 함수를 pandas 객체에 적용하는 방법들이다.

## 정의
- 자기 함수나 다른 라이브러리의 함수를 pandas 객체에 적용하는 일로, 함수가 DataFrame이나 Series 전체, 행이나 열 단위, 원소 단위 가운데 어디에 작용하느냐에 따라 알맞은 메서드가 다르다. [[pandas 문서(pandas)]]의 「User Guide > Essential basic functionality > Function application」 항목을 우리말로 옮겼다(https://pandas.pydata.org/docs/user_guide/basics.html#function-application).

## 헷갈리는 것·비교
- 같은 절은 pipe()(표 전체), apply()(행·열 단위), agg()·transform()(집계 API), map()(원소 단위)을 소제목으로 둔다.

## 관계
- 먼저 알 것: [[함수]]. 정의 견줌: 정의가 함수를 pandas 객체에 적용하는 일이라 함수를 먼저 알아야 한다.
- 먼저 알 것: [[Series(pandas)]]. 자료: 인용이 함수가 작용하는 대상으로 「an entire DataFrame or Series」를 든다.
- 상위 없음: 정의의 「적용하는 일」은 메서드 호출 하나를 가리켜, 활동들의 집합인 프로세스로 보지 않는다. 다른 상위어도 정의에 없다.

## 키워드 출처
- vault#36 교안 키워드 `apply-function`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
