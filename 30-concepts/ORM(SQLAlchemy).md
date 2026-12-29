---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["SQLAlchemy ORM"]
en_label: "SQLAlchemy Object Relational Mapper"
definition: "SQLAlchemy Core 위에 세워, 데이터베이스 스키마에 대응시킨 도메인 객체 모델로 작업하는 수단을 주는 SQLAlchemy의 구성 요소다."
scope_note: "SQLAlchemy의 ORM만 다룬다. 같은 절은 ORM이 작업 단위(unit of work) 패턴으로 객체의 상태 변화를 INSERT, UPDATE, DELETE로 바꾼다고 적는다. 제품을 가리지 않는 일반 ORM 개념은 공식 정의를 찾지 못해 이 노트에 넣지 않는다."
broader_partitive: ["[[SQLAlchemy]]"]
related: ["[[관계(SQLAlchemy ORM)]]"]
derives_from: ["[[SQLAlchemy 2.0 문서(SQLAlchemy)]]"]
---
# ORM(SQLAlchemy)

> 한 줄 요약: 파이썬 객체 모델을 데이터베이스 스키마에 대응시켜 다루게 하는 SQLAlchemy 부분이다.

## 정의
- SQLAlchemy Core 위에 세워, 데이터베이스 스키마에 대응시킨 도메인 객체 모델로 작업하는 수단을 주는 SQLAlchemy의 구성 요소다. [[SQLAlchemy 2.0 문서(SQLAlchemy)]]의 「Overview」 항목을 우리말로 옮겼다(https://docs.sqlalchemy.org/en/20/intro.html#overview).

## 헷갈리는 것·비교
- SQLAlchemy의 ORM만 다룬다. 같은 절은 ORM이 작업 단위(unit of work) 패턴으로 객체의 상태 변화를 INSERT, UPDATE, DELETE로 바꾼다고 적는다. 제품을 가리지 않는 일반 ORM 개념은 공식 정의를 찾지 못해 이 노트에 넣지 않는다.

## 관계
- 관련: [[관계(SQLAlchemy ORM)]]. 자료: 같은 용어집의 mapped class 항목이 매핑을 SQLAlchemy ORM에서 클래스를 테이블에 대응시키는 것으로 적고, relationship 정의가 매핑된 클래스를 쓴다.
- 상위(부분): [[SQLAlchemy]]. 정의 견줌: 정의가 「…SQLAlchemy의 구성 요소다」로 전체를 SQLAlchemy라 적는다. 자료: 「the two most significant front-facing portions of SQLAlchemy are the Object Relational Mapper (ORM) and the Core」(https://docs.sqlalchemy.org/en/20/intro.html).

## 키워드 출처
- vault#36 교안 키워드 `orm`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
