---
type: source
created: 2026-12-28
area: ["construction", "design"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.sqlalchemy.org/en/20/
creator: ["SQLAlchemy 작성자와 기여자"]
claim: "SQLAlchemy ORM의 Session은 데이터베이스와의 대화를 맡고 읽어 온 객체를 담아 두며, 바뀐 내용을 한꺼번에 내보내는 작업 단위 패턴을 쓴다."
checked: 2026-12-28
---
# SQLAlchemy 2.0 문서(SQLAlchemy)

> 한 줄 요약: SQLAlchemy ORM의 Session은 데이터베이스와의 대화를 맡고 읽어 온 객체를 담아 두며, 바뀐 내용을 한꺼번에 내보내는 작업 단위 패턴을 쓴다.

## 출처
- SQLAlchemy 2.0 문서
- 읽은 곳: https://docs.sqlalchemy.org/en/20/orm/session_basics.html (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Session Basics > What does the Session do ?(https://docs.sqlalchemy.org/en/20/orm/session_basics.html#what-does-the-session-do): SQLAlchemy ORM에서 데이터베이스와의 모든 대화를 맡고, 수명 동안 읽어 오거나 연결한 모든 객체를 담아 두는 「보관 구역」이다. ORM에 매핑된 객체를 돌려주고 고치는 SELECT 등 질의를 하는 인터페이스를 준다.
2. Engine Configuration(https://docs.sqlalchemy.org/en/20/core/engines.html#engine-configuration): SQLAlchemy 응용의 출발점으로, 실제 데이터베이스와 그 DBAPI의 「본거지」다. 연결 풀과, 특정 데이터베이스·DBAPI 조합과 대화하는 법을 기술하는 Dialect를 거쳐 응용에 전달된다.
3. Connection Pooling(https://docs.sqlalchemy.org/en/20/core/pooling.html#module-sqlalchemy.pool): 오래 유지되는 연결을 메모리에 두어 효율적으로 다시 쓰고, 응용이 동시에 쓸 수 있는 연결의 총수를 관리하게 하는 표준 기법이다.
4. Overview(https://docs.sqlalchemy.org/en/20/intro.html#overview): SQLAlchemy Core 위에 세워, 데이터베이스 스키마에 대응시킨 도메인 객체 모델로 작업하는 수단을 주는 SQLAlchemy의 구성 요소다.
5. Glossary: relationship(https://docs.sqlalchemy.org/en/20/glossary.html#term-relationship): 매핑된 두 클래스를 잇는 단위로, 데이터베이스의 두 테이블 사이의 어떤 관계에 대응한다.
6. Overview(https://docs.sqlalchemy.org/en/20/intro.html): 데이터베이스와 Python으로 작업하기 위한 포괄적인 도구 모음으로, 따로 또는 함께 쓸 수 있는 여러 기능 영역을 가지며 가장 중요한 앞면 부분은 ORM과 Core다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[세션(SQLAlchemy)]], [[엔진(SQLAlchemy)]], [[연결 풀]], [[ORM(SQLAlchemy)]], [[관계(SQLAlchemy ORM)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[SQLAlchemy]]
