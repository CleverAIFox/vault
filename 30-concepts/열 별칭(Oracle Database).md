---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["c_alias", "column alias"]
en_label: "column alias (c_alias)"
definition: "SELECT 목록의 열 식에 붙이는 별칭으로, 질의가 도는 동안 그 선택 목록 항목의 이름을 바꾸며 Oracle Database가 결과 집합의 열 머리글에 쓴다. AS 키워드는 생략할 수 있다."
scope_note: "별칭은 order_by_clause에서 쓸 수 있지만 질의의 다른 절에서는 쓸 수 없다(같은 문단)."
no_broader: "정의가 전체로 이르는 것은 SELECT 목록의 열 식이고, SELECT 목록이 SELECT 문의 부분이라는 자료 문장을 이 노트에 두지 않았다."
prerequisites: ["[[SELECT 문]]"]
related: ["[[ORDER BY 절]]"]
derives_from: ["[[Oracle Database SQL 언어 참조(Oracle)]]"]
---
# 열 별칭(Oracle Database)

> 한 줄 요약: SELECT 목록의 열 식에 붙여 결과의 열 머리글이 되는 이름이다.

## 정의
- SELECT 목록의 열 식에 붙이는 별칭으로, 질의가 도는 동안 그 선택 목록 항목의 이름을 바꾸며 Oracle Database가 결과 집합의 열 머리글에 쓴다. AS 키워드는 생략할 수 있다. [[Oracle Database SQL 언어 참조(Oracle)]]의 「SELECT > Semantics > select_list > c_alias」 항목을 우리말로 옮겼다(https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/SELECT.html#GUID-CFA006CA-6FF1-4972-821E-6996142A51C6__GUID-0A833C7D-FCDD-49CC-82E5-54542384CAFA).

## 헷갈리는 것·비교
- 별칭은 order_by_clause에서 쓸 수 있지만 질의의 다른 절에서는 쓸 수 없다(같은 문단).

## 관계
- 먼저 알 것: [[SELECT 문]]. 자료: 정의가 SELECT 문의 select list item 이름을 바꾸는 것이라 SELECT 문을 먼저 알아야 한다.
- 관련: [[ORDER BY 절]]. 자료: 같은 문단이 The alias can be used in the order_by_clause라고 적는다.
- 상위 없음: 정의가 전체로 이르는 것은 SELECT 목록의 열 식이고, SELECT 목록이 SELECT 문의 부분이라는 자료 문장을 이 노트에 두지 않았다.

## 키워드 출처
- vault#36 교안 키워드 `column-alias`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
