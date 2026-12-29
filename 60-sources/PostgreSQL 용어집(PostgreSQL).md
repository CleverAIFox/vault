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
checked: 2026-12-29
---
# PostgreSQL 용어집(PostgreSQL)

> 한 줄 요약: PostgreSQL 문서의 부록 용어집. 관계형 데이터베이스 일반 용어와 PostgreSQL만의 용어를 함께 싣는다.

## 출처
- PostgreSQL Global Development Group, PostgreSQL 19 문서, 부록 「Glossary」.
- 읽은 곳: https://www.postgresql.org/docs/current/glossary.html (2026-12-28. 보조 에이전트가 읽고 보고한 뒤, 쪽을 직접 받아 항목 원문을 대조했다)
- 읽은 곳: 2026-12-29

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
13. Select(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-SELECT): 데이터베이스에 데이터를 요청하는 SQL 명령이다. 보통 데이터베이스를 바꾸지 않지만, 질의 안에서 부른 함수의 부수 효과로 데이터가 바뀔 수는 있다.
14. Window function (routine)(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-WINDOW-FUNCTION): 질의에서 쓰는 함수의 한 종류로, 질의 결과 집합의 파티션에 적용되며 결과가 같은 파티션이나 프레임에 있는 행들의 값에 따라 정해진다.
15. Trigger(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-TRIGGER): 관계에 특정 연산(INSERT, UPDATE, DELETE, TRUNCATE)이 적용될 때마다 실행되도록 정의할 수 있는 함수다. 트리거는 자기를 부른 문장과 같은 트랜잭션 안에서 실행되며, 함수가 실패하면 부른 문장도 실패한다.
16. Index (relation)(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-INDEX): 테이블이나 구체화된 뷰에서 이끌어 낸 데이터를 담는 관계로, 내부 구조가 원래 데이터를 빠르게 찾고 접근하도록 돕는다.
17. Null(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-NULL): 관계형 데이터베이스 이론의 중심 원리인 비존재의 개념으로, 확정된 값이 없음을 나타낸다.
18. Role(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-ROLE): 인스턴스에 대한 접근 권한의 모음이다. 롤 자체도 다른 롤에 부여할 수 있는 권한이다.
19. Constraint(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-CONSTRAINT): 테이블 안에, 또는 도메인의 속성에 허용되는 데이터 값에 대한 제한이다.
20. Session(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-SESSION): 클라이언트와 백엔드가 연결을 통해 통신하며 상호작용할 수 있게 하는 상태다.
21. Instance (Database server: See Instance)(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-INSTANCE): 공통 공유 메모리 영역으로 통신하는 백엔드 프로세스와 보조 프로세스의 묶음이다. postmaster 프로세스 하나가 인스턴스를 관리하고, 인스턴스 하나는 데이터베이스 클러스터 하나와 그 안의 모든 데이터베이스를 관리한다.
22. Key(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-KEY): 테이블이나 다른 관계 안의 행을, 그 관계의 속성 하나 이상에 담긴 값으로 식별하는 수단이다.
23. Relation(https://www.postgresql.org/docs/current/glossary.html): 수학에서 관계는 튜플의 집합이고, 「관계형 데이터베이스」라는 말의 관계도 이 뜻이다. PostgreSQL에서는 흔히 이름과, 정해진 순서로 정의된 속성들의 목록을 가진 SQL 객체를 뜻하는 말로 쓰며, 테이블, 시퀀스, 뷰, 외래 테이블, 구체화된 뷰, 복합 자료형, 인덱스가 모두 이 뜻의 관계다.
24. Checkpoint(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-CHECKPOINT): WAL 순서의 한 지점으로, 그 앞에 공유 메모리에서 바뀐 정보가 힙과 인덱스 데이터 파일에 모두 반영됐음이 보장되는 곳이다. 그 지점을 표시하려고 체크포인트 레코드를 WAL에 쓰고 내린다. 그 지점에 이르는 일 자체도 체크포인트라 한다. 정해진 시간이 지나거나 일정량의 기록이 쓰이면 시작되고, CHECKPOINT 명령으로도 부를 수 있다.
25. Savepoint(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-SAVEPOINT): 트랜잭션 단계의 순서 안에 둔 특별한 표시로, 그 뒤의 데이터 변경을 그 시점으로 되돌릴 수 있다.
26. 함께 읽은 곳: 28.5 WAL Configuration(https://www.postgresql.org/docs/current/wal-configuration.html): 크래시가 나면 크래시 복구 절차는 가장 새 체크포인트 레코드를 보고 REDO를 시작할 WAL의 지점(redo record)을 정한다. 그 앞의 데이터 파일 변경은 이미 디스크에 있음이 보장된다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[트랜잭션]], [[ACID 성질]], [[잠금(데이터베이스)]], [[행(데이터베이스)]], [[열(데이터베이스)]], [[뷰(데이터베이스)]], [[테이블]], [[스키마(데이터베이스)]], [[데이터베이스]], [[조인]], [[기본 키]], [[외래 키]]
- vault#36 2차에서 정의 근거로 더 쓴 개념 노트: [[SELECT 문]], [[윈도 함수]], [[트리거(데이터베이스)]], [[인덱스(데이터베이스)]], [[널(SQL)]], [[롤(데이터베이스)]], [[제약 조건(데이터베이스)]], [[세션(데이터베이스)]], [[인스턴스(PostgreSQL)]]
- vault#224에서 정의 근거로 더 쓴 개념 노트: [[키(데이터베이스)]]
- vault#36 뼈대에서 정의 근거로 더 쓴 개념 노트: [[관계(데이터베이스)]]
- vault#239: 개념 [[체크포인트]]의 「헷갈리기 쉬운 것」(PostgreSQL의 WAL 체크포인트와 세이브포인트).
