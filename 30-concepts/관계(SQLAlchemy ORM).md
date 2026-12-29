---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["relationship()"]
en_label: "relationship (SQLAlchemy)"
definition: "매핑된 두 클래스를 잇는 단위로, 데이터베이스의 두 테이블 사이의 어떤 관계에 대응한다."
scope_note: "같은 항목은 relationship() 함수로 정의하며, SQLAlchemy가 이를 일대다, 다대일, 다대다 가운데 하나로 분류한다고 적는다."
no_broader: "정의의 상위어 「잇는 단위」에 해당하는 개념 노트가 없고, ORM(SQLAlchemy)의 부분이라는 문장도 정의에 없다."
related: ["[[ORM(SQLAlchemy)]]"]
prerequisites: ["[[테이블]]"]
derives_from: ["[[SQLAlchemy 2.0 문서(SQLAlchemy)]]"]
---
# 관계(SQLAlchemy ORM)

> 한 줄 요약: 두 매핑 클래스를 이어 테이블 사이 관계를 객체에서 다루게 하는 단위다.

## 정의
- 매핑된 두 클래스를 잇는 단위로, 데이터베이스의 두 테이블 사이의 어떤 관계에 대응한다. [[SQLAlchemy 2.0 문서(SQLAlchemy)]]의 「Glossary: relationship」 항목을 우리말로 옮겼다(https://docs.sqlalchemy.org/en/20/glossary.html#term-relationship).

## 헷갈리는 것·비교
- 같은 항목은 relationship() 함수로 정의하며, SQLAlchemy가 이를 일대다, 다대일, 다대다 가운데 하나로 분류한다고 적는다.
- ER 모델의 관계(개체 사이의 연관)와 다르다. 이 노트는 SQLAlchemy의 매핑 클래스 사이 연결이다.

## 관계
- 관련: [[ORM(SQLAlchemy)]]. 자료: 같은 용어집의 mapped class 항목이 매핑을 SQLAlchemy ORM에서 클래스를 테이블에 대응시키는 것으로 적고, relationship 정의가 매핑된 클래스를 쓴다.
- 먼저 알 것: [[테이블]]. 자료: 정의가 'between the two tables in the database'로 테이블을 쓴다.
- 상위 없음: 정의의 상위어 「잇는 단위」에 해당하는 개념 노트가 없고, ORM(SQLAlchemy)의 부분이라는 문장도 정의에 없다.

## 키워드 출처
- vault#36 교안 키워드 `orm-relationship`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
