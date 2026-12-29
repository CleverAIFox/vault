---
type: concept
created: 2026-12-28
area: ["construction", "design"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["SQLAlchemy Session", "ORM 세션"]
en_label: "Session (SQLAlchemy ORM)"
definition: "SQLAlchemy ORM에서 데이터베이스와의 모든 대화를 맡고, 수명 동안 읽어 오거나 연결한 모든 객체를 담아 두는 「보관 구역」이다. ORM에 매핑된 객체를 돌려주고 고치는 SELECT 등 질의를 하는 인터페이스를 준다."
no_broader: "정의의 상위어 「보관 구역」에 해당하는 개념 노트가 없다. SQLAlchemy ORM의 부분이라는 문장은 정의에 없다."
related: ["[[트랜잭션]]"]
derives_from: ["[[SQLAlchemy 2.0 문서(SQLAlchemy)]]"]
---
# 세션(SQLAlchemy)

> 한 줄 요약: SQLAlchemy ORM이 데이터베이스와 대화하고 읽은 객체를 담아 두는 곳이다.

## 정의
- SQLAlchemy ORM에서 데이터베이스와의 모든 대화를 맡고, 수명 동안 읽어 오거나 연결한 모든 객체를 담아 두는 「보관 구역」이다. ORM에 매핑된 객체를 돌려주고 고치는 SELECT 등 질의를 하는 인터페이스를 준다. [[SQLAlchemy 2.0 문서(SQLAlchemy)]]의 「Session Basics > What does the Session do ?」 항목을 우리말로 옮겼다(https://docs.sqlalchemy.org/en/20/orm/session_basics.html#what-does-the-session-do).

## 헷갈리는 것·비교
- 「세션(데이터베이스)」(서버 쪽 연결 세션)과 다르다. 같은 절은 바뀐 내용을 질의·커밋 전에 한꺼번에 내보내는 방식을 작업 단위(unit of work) 패턴이라 부른다.

## 관계
- 관련: [[트랜잭션]]. 자료: 같은 절이 세션이 연결을 얻은 뒤 「establishes a transaction on that connection」이라고 적는다.
- 상위 없음: 정의의 상위어 「보관 구역」에 해당하는 개념 노트가 없다. SQLAlchemy ORM의 부분이라는 문장은 정의에 없다.

## 키워드 출처
- vault#36 교안 키워드 `orm-session`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
