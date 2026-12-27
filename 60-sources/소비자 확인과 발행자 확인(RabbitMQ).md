---
type: source
created: 2026-12-26
area: [operations, architecture]
subject: [ccs/computer-systems-organization, ccs/networks]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://www.rabbitmq.com/docs/confirms
creator: ["RabbitMQ", "Broadcom"]
claim: 수동 확인 모드에서 확인받지 못한 배달은 채널이나 연결이 닫히면 자동으로 다시 대기열에 들어가므로 소비자는 재배달을 견디도록 멱등이어야 하고, 발행자는 발행자 확인(confirm)을 써야 브로커가 메시지를 받았음(지속 메시지는 디스크 기록)을 알 수 있다.
checked: 2026-12-26
---
# 소비자 확인과 발행자 확인(RabbitMQ)

> 한 줄 요약: RabbitMQ가 소비자의 처리 완료(ack)와 브로커의 수신 완료(publisher confirm)를 어떻게 주고받는지 설명하는 공식 문서다.

## 출처
- 기관: RabbitMQ(문서 원본 저작권 표기 Broadcom, Apache License 2.0)
- 원제: Consumer Acknowledgements and Publisher Confirms (RabbitMQ 4.4 문서)
- 읽은 곳: rabbitmq.com은 자동 요청을 막는 확인 쪽("Just a moment...")을 돌려줘 웹 쪽을 열지 못했다. 같은 문서의 원본인 공식 저장소 rabbitmq/rabbitmq-website의 `versioned_docs/version-4.4/confirms.md`(마지막 변경 커밋 44f3c56, 2026-11-18)를 처음부터 끝까지 읽었다(2026-12-26). 저장소의 `versions.json` 맨 앞 판이 4.4라 /docs/confirms가 이 판을 보여 준다고 보았다(「확인 필요」: 웹 쪽과 같은지 직접 대조하지 못했다).
- 범위: AMQP 0-9-1 기준. 다른 프로토콜도 생각은 거의 같다고 적는다.

## 핵심
1. 두 기능은 서로를 모른다. 발행자 확인은 발행자와 브로커(대기열 리더 복제본) 사이만, 소비자 확인은 브로커와 소비자 사이만 다룬다("entirely orthogonal and unaware of each other", Are Publisher Confirms Related…).
2. 자동 확인 모드는 보내는 즉시 배달 완료로 친다. 소비자 연결이나 채널이 먼저 닫히면 메시지를 잃으므로 "should be considered unsafe"라고 적는다(Acknowledgement Modes).
3. 수동 확인에서 확인받지 못한 배달은 그 채널(또는 연결)이 닫히면 자동으로 다시 대기열에 들어간다. 연결 끊김, 소비자 프로세스 실패, 채널 수준 프로토콜 예외가 모두 해당한다. 그래서 소비자는 재배달을 처리할 수 있어야 하고 멱등성을 염두에 두고 만들어야 한다. 재배달에는 `redeliver` 표시가 붙고, 전에 다른 소비자에게 갔던 메시지를 받을 수도 있다(Automatic Requeueing).
4. `basic.reject`·`basic.nack`의 `requeue`가 false면 메시지는 설정된 데드레터 교환기로 가고, 없으면 버려진다. true면 다시 대기열에 넣는다(Negative Acknowledgement and Requeuing).
5. 모든 소비자가 일시적 문제로 다시 넣기만 하면 재대기·재배달 고리가 생겨 대역폭과 CPU를 쓴다. 재배달 횟수를 세어 영구히 거부하거나, 지연을 두고 다시 넣으라고 한다(같은 절).
6. 발행자 확인: 표준 AMQP 0-9-1에서 메시지를 잃지 않는 유일한 방법은 트랜잭션인데 처리량을 250배 떨어뜨린다. 그래서 확인 메커니즘을 두었다(Publisher Confirms).
7. 지속 메시지를 내구 대기열에 보내면 `basic.ack`는 디스크에 기록한 뒤 온다. 쿼럼 대기열에서는 복제본 정족수가 받아들인 뒤다(When Will Published Messages Be Confirmed).

## 절별 요약
- 배달 태그: 채널마다 매기는 단조 증가 정수. 받은 채널과 다른 채널에서 확인하면 "unknown delivery tag" 예외로 채널이 닫힌다. 같은 태그를 두 번 확인해도 같은 오류다.
- `multiple` 필드: true면 지정 태그까지 미확인 배달을 한 번에 확인한다.
- 쿼럼 대기열: `basic.reject`로 다시 넣은 배달은 대기열의 배달 한도에 세어지고 한도를 넘으면 데드레터되거나 버려진다. `basic.nack`로 다시 넣은 것은 세지 않는다.
- 프리페치(QoS): 채널의 미확인 배달 수 상한. 0은 무제한. 100~300이 보통 처리량이 가장 좋고 소비자를 덮칠 위험도 크지 않다고 적는다. 1은 가장 보수적이다. 쿼럼 대기열은 소비자 프리페치를 2,000으로 묶는다.
- 발행 nack: 대기열을 맡은 Erlang 프로세스에 내부 오류가 있을 때만 온다. confirm 모드 뒤 발행된 메시지는 각각 한 번씩 ack 또는 nack된다.
- 확인 지연: 메시지 저장소는 몇백 ms 간격으로 묶어 디스크에 기록하므로 ack가 몇백 ms 늦을 수 있다. 확인은 비동기로 처리하라고 권한다.
- 확인 순서: 대개 발행 순서대로 오지만 다를 수 있으니 순서에 기대지 말라고 한다.
- 보장 배달 예: 확인을 켜지 않으면 디스크 기록 전에 노드가 죽을 때 지속 메시지도 잃을 수 있다. 확인을 켰다면 그 메시지의 ack가 오지 않았을 것이다.

## 내 생각
- "소비자가 자동 재전달하지 않는다"는 설정으로 끌 수 있는 것이 아니다. 수동 확인을 쓰는 한, ack 전에 연결이 끊기면 브로커가 다시 넣는다. 끌 수 있는 것은 소비자가 `requeue=true`로 다시 넣는 동작이다.
- 발행 쪽 확인과 소비 쪽 확인이 따로라서, 끝에서 끝까지의 "한 번만 처리"는 브로커가 주지 않는다. 발행 쪽은 [[트랜잭셔널 아웃박스(Richardson)]], 소비 쪽은 [[멱등 소비자(Richardson)]]로 채운다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]: 3절의 근거. 확인 전 연결이 끊기면 브로커가 다시 배달하므로(Automatic Requeueing) 판정 작업 소비자는 멱등이어야 한다. 이전 판의 "RabbitMQ 소비자는 자동 재전달하지 않는다"는 이 점을 반영해 2026-12-26에 고쳤다.
