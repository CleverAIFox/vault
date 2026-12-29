---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Engine", "SQLAlchemy Engine"]
en_label: "Engine (SQLAlchemy)"
definition: "SQLAlchemy 응용의 출발점으로, 실제 데이터베이스와 그 DBAPI의 「본거지」다. 연결 풀과, 특정 데이터베이스·DBAPI 조합과 대화하는 법을 기술하는 Dialect를 거쳐 응용에 전달된다."
scope_note: "키워드 「DB 엔진·연결 풀」 가운데 연결 풀은 「연결 풀」 노트에 따로 쓴다."
broader_generic: ["[[객체]]"]
prerequisites: ["[[연결 풀]]"]
derives_from: ["[[SQLAlchemy 2.0 문서(SQLAlchemy)]]"]
---
# 엔진(SQLAlchemy)

> 한 줄 요약: SQLAlchemy가 데이터베이스와 DBAPI에 닿는 출발점 객체.

## 정의
- SQLAlchemy 응용의 출발점으로, 실제 데이터베이스와 그 DBAPI의 「본거지」다. 연결 풀과, 특정 데이터베이스·DBAPI 조합과 대화하는 법을 기술하는 Dialect를 거쳐 응용에 전달된다. [[SQLAlchemy 2.0 문서(SQLAlchemy)]]의 「Engine Configuration」 항목을 우리말로 옮겼다(https://docs.sqlalchemy.org/en/20/core/engines.html#engine-configuration).

## 헷갈리는 것·비교
- 키워드 「DB 엔진·연결 풀」 가운데 연결 풀은 「연결 풀」 노트에 따로 쓴다.

## 관계
- 먼저 알 것: [[연결 풀]]. 자료: 정의 문장이 Engine이 연결 풀을 거쳐 응용에 전달된다고 적는다(SQLAlchemy Engine Configuration).
- 상위(종류): [[객체]]. 자료: SQLAlchemy 문서가 Engine을 객체라 적고, Python에서 객체는 상태와 동작을 가진 모든 데이터이므로 모든 Engine은 객체다.

## 키워드 출처
- vault#36 교안 키워드 `db-engine`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
