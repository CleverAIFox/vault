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
url: https://microservices.io/patterns/data/transactional-outbox.html
creator: ["Chris Richardson"]
claim: 서비스는 보낼 메시지를 업무 데이터를 바꾸는 같은 DB 트랜잭션 안에서 아웃박스에 저장하고, 별도 중계기가 브로커로 보낸다. 그러면 2PC 없이 커밋될 때만 메시지가 나가지만, 중계기가 같은 메시지를 두 번 보낼 수 있어 소비자는 멱등이어야 한다.
checked: 2026-12-26
---
# 트랜잭셔널 아웃박스(Richardson)

> 한 줄 요약: DB 갱신과 메시지 발행을 한 트랜잭션처럼 묶으려고, 메시지를 먼저 DB의 아웃박스에 적고 따로 보내는 패턴이다.

## 출처
- 저자: Chris Richardson(microservices.io 운영자, 『Microservices Patterns』 저자)
- 원제: Pattern: Transactional outbox
- 실린 곳: microservices.io 패턴 목록. 다른 이름 "Application events". 쪽 메타데이터의 저작 연도는 2017, 쪽 아래 저작권 표기는 2026이다.
- 읽은 곳: 위 URL의 웹 페이지 본문 전체(Context, Problem, Forces, Solution, Result context, Related patterns, Learn more)(2026-12-26). 저자 본인 사이트다.
- 읽지 않은 것: 저자 책의 자세한 설명, Transaction log tailing·Polling publisher 패턴 쪽.

## 핵심
1. 문제: 명령은 DB의 집합체를 바꾸고 브로커에 메시지를 보내야 하며, 둘은 원자적이어야 한다. DB와 브로커를 걸친 2PC는 지원되지 않거나 바람직하지 않다(Context, Forces).
2. 2PC 없이 트랜잭션 중간에 보내면 커밋된다는 보장이 없고, 커밋 뒤에 보내면 보내기 전에 죽을 수 있다(Context).
3. 해법: 보낼 메시지를 업무 엔터티를 바꾸는 트랜잭션 안에서 DB에 저장하고, 별도 프로세스(메시지 중계기)가 브로커로 보낸다(Solution).
4. 결과: 2PC를 쓰지 않고, 트랜잭션이 커밋될 때만(if and only if) 메시지가 나가며, 앱이 보낸 순서대로 브로커에 간다(Result context).
5. 중계기는 메시지를 두 번 보낼 수 있다. 보낸 뒤 그 사실을 기록하기 전에 죽으면 재시작 뒤 다시 보낸다. 그래서 소비자는 멱등이어야 하고, 처리한 메시지 ID를 기록하는 방법을 든다(Result context).

## 절별 요약
- 참여자: 발신자(서비스), DB(업무 엔터티와 아웃박스), 아웃박스(관계형이면 테이블, NoSQL이면 각 레코드의 속성), 메시지 중계기.
- 순서: 같은 집합체를 바꾸는 트랜잭션 T1, T2가 이벤트 E1, E2를 내면 E1이 먼저 발행돼야 한다. 서비스 인스턴스가 여럿이어도 지켜야 한다. 소비자에게 같은 순서로 배달하는 것은 이 패턴의 범위 밖이라고 적는다.
- 단점: 개발자가 DB를 바꾼 뒤 메시지 발행을 잊을 수 있어 오류가 나기 쉽다.
- 관련 패턴: Saga와 Domain event가 이 패턴을 필요하게 만들고, Event sourcing은 다른 해법이다. 중계기 구현은 Transaction log tailing과 Polling publisher 두 가지다.

## 내 생각
- 원문은 "발행이 정확히 한 번"을 약속하지 않는다. 커밋과 발행의 원자성은 주지만 중복 발행은 남기고, 그 처리를 소비자의 멱등성으로 넘긴다. [[멱등 소비자(Richardson)]]와 짝으로 읽는다.
- 원문은 패턴 소개 쪽이라 실험이나 측정이 없다. 근거의 무게는 실무 패턴 목록 수준이다.
