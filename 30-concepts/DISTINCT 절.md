---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["DISTINCT", "SELECT DISTINCT"]
en_label: "DISTINCT clause"
definition: "SELECT 문에서 결과 집합의 중복 행을 없애고 중복 묶음마다 한 행만 남기게 하는 절이다. 반대인 SELECT ALL은 모든 행을 남기며 기본값이다."
scope_note: "DISTINCT ON (식, ...)은 주어진 식의 값이 같은 행 묶음마다 첫 행만 남기는 PostgreSQL 확장 형태다. UNION, INTERSECT, EXCEPT에서는 중복 제거가 기본이다."
broader_partitive: ["[[SELECT 문]]"]
prerequisites: ["[[SELECT 문]]"]
derives_from: ["[[PostgreSQL 문서(PostgreSQL)]]"]
---
# DISTINCT 절

> 한 줄 요약: SELECT 결과에서 중복 행을 없애는 절.

## 정의
- SELECT 문에서 결과 집합의 중복 행을 없애고 중복 묶음마다 한 행만 남기게 하는 절이다. 반대인 SELECT ALL은 모든 행을 남기며 기본값이다. [[PostgreSQL 문서(PostgreSQL)]]의 「SELECT — DISTINCT Clause」 항목을 우리말로 옮겼다(https://www.postgresql.org/docs/current/sql-select.html#SQL-DISTINCT).

## 헷갈리는 것·비교
- DISTINCT ON (식, ...)은 주어진 식의 값이 같은 행 묶음마다 첫 행만 남기는 PostgreSQL 확장 형태다. UNION, INTERSECT, EXCEPT에서는 중복 제거가 기본이다.

## 관계
- 먼저 알 것: [[SELECT 문]]. 자료: 인용문이 SELECT DISTINCT를 지정하면 결과 집합에서 중복 행을 없앤다고 적는다.
- 상위(부분): [[SELECT 문]]. 정의 견줌: 정의가 SELECT 문의 절이라고 적어 언제나 SELECT 문의 한 부분이다.

## 키워드 출처
- vault#36 교안 키워드 `distinct`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
