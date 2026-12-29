---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["ORDER BY"]
en_label: "ORDER BY clause"
definition: "결과 행을 지정한 식에 따라 정렬하게 하는 SELECT 문의 절이다. 가장 왼쪽 식으로 같은 행은 다음 식으로 비교하고, 모든 식으로 같으면 구현에 따른 순서로 돌려준다."
scope_note: "같은 페이지는 ORDER BY가 없으면 시스템이 가장 빨리 만들 수 있는 순서로 행을 돌려준다고 적는다. 윈도 정의 안의 ORDER BY는 문장 수준 ORDER BY와 비슷하게 해석하되, 출력 열의 이름이나 번호를 쓰지 못한다."
broader_partitive: ["[[SELECT 문]]"]
prerequisites: ["[[SELECT 문]]"]
related: ["[[행(데이터베이스)]]", "[[열 별칭(Oracle Database)]]"]
derives_from: ["[[PostgreSQL 문서(PostgreSQL)]]"]
---
# ORDER BY 절

> 한 줄 요약: SELECT 결과 행을 정렬하는 절.

## 정의
- 결과 행을 지정한 식에 따라 정렬하게 하는 SELECT 문의 절이다. 가장 왼쪽 식으로 같은 행은 다음 식으로 비교하고, 모든 식으로 같으면 구현에 따른 순서로 돌려준다. [[PostgreSQL 문서(PostgreSQL)]]의 「SELECT — ORDER BY Clause」 항목을 우리말로 옮겼다(https://www.postgresql.org/docs/current/sql-select.html#SQL-ORDERBY).

## 헷갈리는 것·비교
- 같은 페이지는 ORDER BY가 없으면 시스템이 가장 빨리 만들 수 있는 순서로 행을 돌려준다고 적는다. 윈도 정의 안의 ORDER BY는 문장 수준 ORDER BY와 비슷하게 해석하되, 출력 열의 이름이나 번호를 쓰지 못한다.

## 관계
- 먼저 알 것: [[SELECT 문]]. 자료: sql-select 페이지 설명은 ORDER BY 절을 지정하면 SELECT가 돌려주는 행이 그 순서로 정렬된다고 적는다.
- 관련: [[행(데이터베이스)]]. 자료: 인용문이 ORDER BY가 결과 행(result rows)을 정렬한다고 적는다.
- 관련: [[열 별칭(Oracle Database)]]. 자료: 같은 문단이 The alias can be used in the order_by_clause라고 적는다.
- 상위(부분): [[SELECT 문]]. 정의 견줌: 정의가 SELECT 문의 절이라고 적어 언제나 SELECT 문의 한 부분이다.

## 키워드 출처
- vault#36 교안 키워드 `order-by`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
