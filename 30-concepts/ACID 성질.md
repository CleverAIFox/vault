---
type: concept
created: 2026-12-28
area: ["architecture"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["ACID"]
en_label: ACID
definition: 원자성, 일관성, 격리성, 지속성. 동시 실행이나 오류, 정전이 있어도 데이터베이스 트랜잭션이 올바르게 하려는 성질들이다.
broader_generic: ["[[속성]]"]
related: ["[[트랜잭션]]", "[[인스턴스(PostgreSQL)]]"]
derives_from: ["[[PostgreSQL 용어집(PostgreSQL)]]"]
---
# ACID 성질

> 한 줄 요약: 트랜잭션이 지켜야 하는 원자성·일관성·격리성·지속성이다.

## 정의
- 원자성, 일관성, 격리성, 지속성. 동시 실행이나 오류, 정전이 있어도 데이터베이스 트랜잭션이 올바르게 하려는 성질들이다. [[PostgreSQL 용어집(PostgreSQL)]]의 「ACID, Atomicity, Consistency, Isolation, Durability」 항목을 우리말로 옮겼다.

## 헷갈리는 것·비교
- 용어집은 원자성(모두 되거나 모두 안 됨), 일관성(데이터가 늘 무결성 제약을 지킴), 격리성(커밋 전에는 다른 트랜잭션에 효과가 보이지 않음), 지속성(커밋한 변경은 장애 뒤에도 남음)을 따로 정의한다.

## 관계
- 관련: [[인스턴스(PostgreSQL)]]. 자료: 용어집 Instance 항목 둘째 문단이 인스턴스가 ACID 성질을 보장한다고 적는다.
- 관련: [[트랜잭션]]. 자료: ACID를 트랜잭션이 올바르게 하려는 성질들로 정의한다
- 상위(종류): [[속성]]. 정의 견줌: 정의가 ACID를 트랜잭션이 올바르게 하려는 「성질들」이라 적어 상위어가 성질(속성)이다.

## 키워드 출처
- vault#36 교안 키워드 `acid`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
