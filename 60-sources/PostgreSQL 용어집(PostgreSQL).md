---
type: source
created: 2026-12-28
area: ["architecture"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://www.postgresql.org/docs/current/glossary.html
creator: ["PostgreSQL Global Development Group"]
claim: PostgreSQL 공식 문서의 용어집은 트랜잭션, 잠금, 튜플(행), 열, 뷰, 테이블, 스키마, 데이터베이스, 조인, 기본 키, 외래 키, ACID 같은 데이터베이스 용어의 뜻을 정한다.
checked: 2026-12-28
---
# PostgreSQL 용어집(PostgreSQL)

> 한 줄 요약: PostgreSQL 문서의 부록 용어집. 관계형 데이터베이스 일반 용어와 PostgreSQL만의 용어를 함께 싣는다.

## 출처
- PostgreSQL Global Development Group, PostgreSQL 19 문서, 부록 「Glossary」.
- 읽은 곳: https://www.postgresql.org/docs/current/glossary.html (2026-12-28. 보조 에이전트가 읽고 보고한 뒤, 쪽을 직접 받아 항목 원문을 대조했다)

## 핵심
1. Transaction: 하나의 원자적 명령처럼 움직여야 하는 명령들의 묶음. 모두 성공하거나 모두 실패하며, 끝나기 전에는(격리 수준에 따라서는 그 뒤에도) 다른 세션에서 효과가 보이지 않는다.
2. ACID, Atomicity, Consistency, Isolation, Durability: 원자성, 일관성, 격리성, 지속성. 동시 실행이나 오류, 정전이 있어도 데이터베이스 트랜잭션이 올바르게 하려는 성질들이다.
3. Lock: 프로세스가 자원에 대한 동시 접근을 제한하거나 막게 하는 장치.
4. Row, Tuple: 정해진 순서를 가진 속성들의 모음(튜플) 가운데, 그 순서를 테이블(또는 다른 관계)이 정하는 것. PostgreSQL 용어집은 행을 튜플로 넘겨 정의한다.
5. Column: 테이블이나 뷰에 있는 속성. 속성은 튜플 안에서 이름과 자료형을 가진 요소다.
6. View: SELECT 문으로 정의하되 자기 저장 공간은 없는 관계. 질의가 뷰를 가리키면 뷰의 정의가 하위 질의처럼 그 자리에 들어간다.
7. Table: 같은 데이터 구조(같은 수의 속성이 같은 순서로, 자리마다 같은 이름과 자료형)를 가진 튜플들의 모음. PostgreSQL에서 가장 흔한 관계다.
8. Schema: 같은 데이터베이스 안의 SQL 객체들을 위한 이름 공간. SQL 객체는 꼭 하나의 스키마에 속한다. 더 넓게는 한 데이터베이스의 모든 데이터 기술(테이블 정의, 제약 등)을 뜻하기도 한다.
9. Database: 이름이 붙은 지역 SQL 객체들의 모음.
10. Join: 여러 관계의 데이터를 합치려고 질의에서 쓰는 연산이자 SQL 키워드.
11. Primary key: 테이블(또는 다른 관계)에 정의한 고유 제약의 특별한 경우로, 기본 키의 모든 속성이 널이 아님을 보장한다. 테이블마다 하나만 있다.
12. Foreign key: 테이블의 하나 이상의 열에 정의한 제약으로, 그 열의 값이 다른(드물게 같은) 테이블의 행 0개나 1개를 가리키도록 요구한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[트랜잭션]], [[ACID 성질]], [[잠금(데이터베이스)]], [[행(데이터베이스)]], [[열(데이터베이스)]], [[뷰(데이터베이스)]], [[테이블]], [[스키마(데이터베이스)]], [[데이터베이스]], [[조인]], [[기본 키]], [[외래 키]]
