---
type: source
created: 2026-12-28
area: ["computing", "security"]
subject: ["ccs/information-systems", "ccs/security-and-privacy"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://www.postgresql.org/docs/current/
creator: ["The PostgreSQL Global Development Group"]
claim: "PostgreSQL 공식 문서로, SQL 명령(SELECT, DECLARE 등)과 질의, 데이터 정의, 권한의 동작을 설명한다."
checked: 2026-12-28
---
# PostgreSQL 문서(PostgreSQL)

> 한 줄 요약: PostgreSQL 공식 문서로, SQL 명령(SELECT, DECLARE 등)과 질의, 데이터 정의, 권한의 동작을 설명한다.

## 출처
- PostgreSQL 19 문서(Current, 2026-11-19 출시판), Copyright © 1996-2026 The PostgreSQL Global Development Group
- 읽은 곳: sql-select.html, queries-with.html, sql-declare.html, ddl-priv.html (2026-12-28)

## 핵심
1. SELECT — ORDER BY Clause(https://www.postgresql.org/docs/current/sql-select.html#SQL-ORDERBY): 결과 행을 지정한 식에 따라 정렬하게 하는 SELECT 문의 절이다. 가장 왼쪽 식으로 같은 행은 다음 식으로 비교하고, 모든 식으로 같으면 구현에 따른 순서로 돌려준다.
2. SELECT — DISTINCT Clause(https://www.postgresql.org/docs/current/sql-select.html#SQL-DISTINCT): SELECT 문에서 결과 집합의 중복 행을 없애고 중복 묶음마다 한 행만 남기게 하는 절이다. 반대인 SELECT ALL은 모든 행을 남기며 기본값이다.
3. 7.8. WITH Queries (Common Table Expressions)(https://www.postgresql.org/docs/current/queries-with.html#QUERIES-WITH): WITH 절 안에 적어 더 큰 질의에서 쓰는 보조 문장으로, 한 질의 동안만 있는 임시 테이블을 정의하는 것으로 볼 수 있다. 보조 문장과 WITH 절이 붙는 주 문장은 SELECT, INSERT, UPDATE, DELETE, MERGE 가운데 하나다.
4. DECLARE — define a cursor(https://www.postgresql.org/docs/current/sql-declare.html#SQL-DECLARE): 큰 질의의 결과에서 한 번에 적은 수의 행씩 꺼내는 데 쓰는 것으로, DECLARE로 만들고 FETCH로 행을 가져온다.
5. 5.9. Privileges(https://www.postgresql.org/docs/current/ddl-priv.html#DDL-PRIV): 대부분의 객체는 처음에 소유자(또는 슈퍼유저)만 다룰 수 있으므로, 다른 롤이 그 객체를 쓸 수 있도록 부여해야 하는 허가다.
6. 생성 열(PostgreSQL)(https://www.postgresql.org/docs/current/ddl-generated-columns.html#DDL-GENERATED-COLUMNS): 늘 다른 열로부터 계산되는 특별한 열이다. 열에 대해서는 뷰가 테이블에 대해 하는 역할을 한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[ORDER BY 절]], [[DISTINCT 절]], [[공통 테이블 식]], [[커서(데이터베이스)]], [[권한(데이터베이스)]]
- vault#224에서 정의 근거로 더 쓴 개념 노트: [[파생 속성]]
