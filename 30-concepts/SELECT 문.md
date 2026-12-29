---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["SELECT", "SELECT statement", "SELECT 명령"]
en_label: "SELECT"
definition: "데이터베이스에 데이터를 요청하는 SQL 명령이다. 보통 데이터베이스를 바꾸지 않지만, 질의 안에서 부른 함수의 부수 효과로 데이터가 바뀔 수는 있다."
scope_note: "PostgreSQL 문서의 SELECT 명령 쪽(sql-select)은 WITH, FROM, WHERE, GROUP BY, DISTINCT, ORDER BY, LIMIT 같은 절의 처리 순서를 따로 설명한다."
broader_generic: ["[[명령]]"]
prerequisites: ["[[데이터베이스]]"]
related: ["[[뷰(데이터베이스)]]", "[[공통 테이블 식]]", "[[윈도 함수]]"]
derives_from: ["[[PostgreSQL 용어집(PostgreSQL)]]"]
---
# SELECT 문

> 한 줄 요약: 데이터베이스에서 데이터를 읽어 오는 SQL 명령.

## 정의
- 데이터베이스에 데이터를 요청하는 SQL 명령이다. 보통 데이터베이스를 바꾸지 않지만, 질의 안에서 부른 함수의 부수 효과로 데이터가 바뀔 수는 있다. [[PostgreSQL 용어집(PostgreSQL)]]의 「Select」 항목을 우리말로 옮겼다(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-SELECT).

## 헷갈리는 것·비교
- PostgreSQL 문서의 SELECT 명령 쪽(sql-select)은 WITH, FROM, WHERE, GROUP BY, DISTINCT, ORDER BY, LIMIT 같은 절의 처리 순서를 따로 설명한다.

## 관계
- 먼저 알 것: [[데이터베이스]]. 정의 견줌: 정의가 데이터베이스에 데이터를 요청하는 명령이라고 적으므로 데이터베이스를 먼저 알아야 한다.
- 이것을 먼저 알아야 하는 것: [[DISTINCT 절]]. 자료: 인용문이 SELECT DISTINCT를 지정하면 결과 집합에서 중복 행을 없앤다고 적는다.
- 이것을 먼저 알아야 하는 것: [[ORDER BY 절]]. 자료: sql-select 페이지 설명은 ORDER BY 절을 지정하면 SELECT가 돌려주는 행이 그 순서로 정렬된다고 적는다.
- 관련: [[공통 테이블 식]]. 자료: 인용문이 보조 문장과 주 문장이 SELECT일 수 있다고 적는다.
- 관련: [[뷰(데이터베이스)]]. 정의 견줌: 뷰는 SELECT 문으로 정의하는 관계다.
- 관련: [[윈도 함수]]. 정의 견줌: 윈도 함수는 질의 안에서 쓰이며, PostgreSQL SELECT 명령 쪽은 WINDOW 절이 SELECT 목록이나 ORDER BY 절의 윈도 함수 동작을 지정한다고 적는다.
- 이것을 먼저 알아야 하는 것: [[열 별칭(Oracle Database)]]. 자료: 정의가 SELECT 문의 select list item 이름을 바꾸는 것이라 SELECT 문을 먼저 알아야 한다.
- 하위(부분): [[DISTINCT 절]]. 정의 견줌: 정의가 SELECT 문의 절이라고 적어 언제나 SELECT 문의 한 부분이다.
- 하위(부분): [[ORDER BY 절]]. 정의 견줌: 정의가 SELECT 문의 절이라고 적어 언제나 SELECT 문의 한 부분이다.
- 상위(종류): [[명령]]. 정의 견줌: 정의가 「SQL 명령이다」로 끝나 상위어가 명령이다(뼈대 명령 칸의 경계와 같음).

## 키워드 출처
- vault#36 교안 키워드 `select-statement`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
