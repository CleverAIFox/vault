---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://microservices.io/patterns/data/database-per-service.html
creator: ["Chris Richardson"]
claim: 마이크로서비스에서 각 서비스의 영속 데이터는 그 서비스만 갖고 API로만 내준다. 여러 서비스가 한 데이터베이스를 함께 쓰면 개발 때와 실행 때 결합이 생긴다.
checked: 2026-12-26
---
# 서비스별 데이터베이스와 공유 데이터베이스(Richardson)

> 한 줄 요약: 같은 질문("마이크로서비스의 데이터베이스 구조는?")에 대한 두 패턴 페이지다. 서비스별 데이터베이스를 권하고, 공유 데이터베이스는 안티패턴으로 본다.

## 출처
- 저자·기관: Chris Richardson, microservices.io
- 날짜: 두 페이지 모두 발행일이 없다. 바닥글은 "Copyright © 2026 Chris Richardson"이다.
- 읽은 곳(저자 누리집, 2026-12-26). 두 페이지 전체를 읽었다.
  - 「Pattern: Database per service」 https://microservices.io/patterns/data/database-per-service.html
  - 「Pattern: Shared database」 https://microservices.io/patterns/data/shared-database.html

## 핵심
1. 해법: "Keep each microservice's persistent data private to that service and accessible only via its API." 한 서비스의 트랜잭션은 자기 데이터베이스만 건드린다(Database per service, Solution).
2. 득실: 서비스를 느슨하게 묶고 서비스마다 맞는 데이터베이스를 고를 수 있다. 대신 여러 서비스에 걸친 업무 트랜잭션과 여러 데이터베이스를 잇는 조회가 어렵고, 여러 SQL·NoSQL 데이터베이스를 관리해야 한다(Database per service, Resulting context). 트랜잭션은 Saga, 조회는 API Composition과 CQRS로 푼다고 적는다.
3. 공유 데이터베이스는 익숙한 ACID 트랜잭션을 쓸 수 있고 운영이 단순하지만, 스키마를 바꿀 때 같은 표를 쓰는 모든 팀과 맞춰야 하는 개발 때 결합과, 한 서비스의 긴 트랜잭션이 다른 서비스를 막을 수 있는 실행 때 결합이 생긴다(Shared database, Resulting context). Database per service 페이지는 이것을 "The Shared Database anti-pattern"이라고 부른다.

## 절별 요약
- 데이터를 비공개로 두는 방법 셋(관계형 데이터베이스): 서비스별 비공개 표(private-tables-per-service), 서비스별 스키마(schema-per-service), 서비스별 데이터베이스 서버(database-server-per-service).
- 고려할 힘: 서비스는 따로 개발·배포·확장되게 느슨해야 하지만, 어떤 업무 트랜잭션은 여러 서비스에 걸친 불변식을 지켜야 하고 어떤 조회는 여러 서비스의 데이터를 이어야 한다.

## 내 생각
- 패턴 목록을 정리한 실무자 누리집이다. 효과를 잰 연구는 아니다. 주제가 마이크로서비스이고, 한 프로세스 안 모듈 사이의 데이터 소유를 다루지는 않는다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처)의 서비스마다 DB 계정 나누기. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
