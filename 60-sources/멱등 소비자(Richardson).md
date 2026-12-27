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
url: https://microservices.io/patterns/communication-style/idempotent-consumer.html
creator: ["Chris Richardson"]
claim: 최소 한 번 배달하는 브로커에서는 같은 메시지가 여러 번 올 수 있으므로, 소비자는 처리한 메시지 ID를 DB에 기록해 중복을 찾아 버린다.
checked: 2026-12-26
---
# 멱등 소비자(Richardson)

> 한 줄 요약: 같은 메시지를 여러 번 받아도 한 번 처리한 것과 결과가 같도록, 처리한 메시지 ID를 DB에 남겨 중복을 거르는 패턴이다.

## 출처
- 저자: Chris Richardson(microservices.io)
- 원제: Pattern: Idempotent Consumer
- 읽은 곳: 위 URL의 웹 페이지 본문 전체(Context, Problem, Solution, See also)(2026-12-26). 저자 본인 사이트다.
- 읽지 않은 것: See also의 블로그 글, Eventuate 프레임워크 문서.

## 핵심
1. 최소 한 번(at-least-once) 배달을 보장하는 브로커는 오류가 나도 메시지를 배달하지만, 그 부작용으로 같은 메시지에 소비자가 여러 번 불릴 수 있다(Context).
2. 그래서 소비자는 멱등이어야 한다. 같은 메시지를 여러 번 처리한 결과가 한 번 처리한 결과와 같아야 한다. 예: AccountDebited 메시지마다 잔액에서 빼는 소비자는 중복을 받으면 잔액이 틀린다(Context).
3. 해법: 처리한 메시지 ID를 DB에 기록하고, 처리할 때 DB를 조회해 중복을 찾아 버린다(Solution).

## 절별 요약
- ID를 둘 곳은 둘이다. 따로 둔 PROCESSED_MESSAGES 테이블, 또는 소비자가 만들거나 바꾸는 업무 엔터티 안.
- PROCESSED_MESSAGES 방식: DB 트랜잭션을 시작한 뒤 메시지 ID를 넣는다. 기본 키가 (subscriberId, messageID)라 이미 처리한 메시지면 INSERT가 실패하고, 처리기는 트랜잭션을 되돌리고 메시지를 무시한다.

## 내 생각
- 중복 판정과 업무 처리를 같은 DB 트랜잭션에 넣는 것이 핵심이다. 판정만 따로 하면 판정과 처리 사이에 죽을 때 같은 문제가 남는다. 원문은 이 점을 따로 설명하지 않고 절차로만 보여 준다.
- [[트랜잭셔널 아웃박스(Richardson)]]가 남기는 중복 발행을 받는 쪽이다. 브로커 쪽 근거는 [[소비자 확인과 발행자 확인(RabbitMQ)]]의 자동 재전달 절이 같은 결론(소비자는 멱등이어야 한다)을 낸다.
