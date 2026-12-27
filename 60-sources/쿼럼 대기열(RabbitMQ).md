---
type: source
created: 2026-12-26
area: [operations, architecture]
subject: [ccs/computer-systems-organization]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://www.rabbitmq.com/docs/quorum-queues
creator: ["RabbitMQ", "Broadcom"]
claim: RabbitMQ 쿼럼 대기열은 실패한 배달 횟수(delivery-count)가 배달 한도를 넘은 메시지를 버리거나 데드레터하고, 돌아온 메시지를 횟수에 비례해 늘어나는 선형 지연(delay = min(최소 지연 × delivery-count, 최대 지연))으로 다시 내보내며, 정책으로 켜는 최소 한 번 데드레터링은 대상 대기열의 발행자 확인을 받은 뒤에만 원래 대기열에서 지운다.
checked: 2026-12-26
---
# 쿼럼 대기열(RabbitMQ)

> 한 줄 요약: Raft 합의로 복제되는 RabbitMQ 대기열의 공식 문서다. 배달 한도, 지연 재시도, 최소 한 번 데드레터링이 이 대기열 유형에만 있다.

## 출처
- 기관: RabbitMQ(문서 원본 저작권 표기 Broadcom, Apache License 2.0)
- 원제: Quorum Queues (RabbitMQ 4.4 문서)
- 읽은 곳: 공식 저장소 rabbitmq/rabbitmq-website의 `versioned_docs/version-4.4/quorum-queues/index.md`(마지막 변경 커밋 44f3c56, 2026-11-18). 사용자 지시에 따라 이 원본을 읽었다(2026-12-26). 읽은 절: Overview, Dead Lettering(Activating at-least-once Dead-Lettering, Limitations, Caveats), Delayed Retry, Poison Message Handling(When is delivery count incremented?, Configuring the Limit), Data Safety, Repeatedly Requeued Deliveries, Consumer Timeout(2026-12-27). 복제 구성원 관리, 성능 조정, 자원 사용 절은 읽지 않았다.

## 핵심
1. 쿼럼 대기열은 Raft 합의 알고리즘에 기반한 내구성 있는 복제 대기열이고, 복제되는 고가용 대기열이 필요할 때 기본 선택이다. 고전 대기열 미러링은 4.0부터 없어졌다(Overview).
2. **배달 한도.** 쿼럼 대기열은 실패한 (재)배달 시도 횟수를 세어 `x-delivery-count` 헤더로 보여 준다. 횟수가 한도를 넘은 메시지는 버리거나, DLX가 있으면 데드레터한다. 4.0부터 기본 한도는 20이고, 정책 키 `delivery-limit`로 정한다. `-1`(한도 없음)은 권하지 않는다. 모든 쿼럼 대기열에 어떤 형태든 데드레터 설정을 두라고 권한다(Poison Message Handling).
3. **무엇이 횟수를 올리나(4.3부터).** 한도는 `acquired-count`가 아니라 `delivery-count`로 잰다. `delivery-count`가 오르는 것은 AMQP 0.9.1 `basic.reject`, AMQP 1.0 `rejected`, `modified`(delivery-failed=true), 클라이언트 비정상 종료·연결 끊김이다. `basic.nack`, AMQP 1.0 `released`, 클러스터 안 네트워크 분할, 소비자 시간 초과(제때 ack하지 않음)는 `acquired-count`만 올린다. 그래서 `basic.nack`로 다시 넣으면 한도에 걸리지 않고 끝없이 다시 배달될 수 있으며, 한도에 기대는 소비자는 `basic.reject`로 바꾸라고 한다(When is delivery count incremented?, Message Return Behavior).
4. **지연 재시도(4.3부터).** 거부·nack·modified로 돌아온 메시지를 정해진 시간 붙잡았다가 다시 내보낸다. 지연은 `delay = min(min_delay × delivery_count, max_delay)`이고, 원문은 이것을 "linear back-off"라고 부른다. 예: 최소 1000ms, 최대 30000ms면 1·2·3초, 네 번째부터 30초. 대기열 인자 `x-delayed-retry-type`·`x-delayed-retry-min`·`x-delayed-retry-max` 또는 정책 키 `delayed-retry-type`·`delayed-retry-min`·`delayed-retry-max`로 정한다. 유형은 `disabled`(기본), `all`, `failed`(delivery-count가 오른 경우만: reject, modified(delivery_failed=true), 미확인 메시지가 남은 채 채널 종료), `returned`(오르지 않은 경우만: nack 등)(Delayed Retry).
5. 반복해 다시 넣는 고리(deliver-requeue loop)를 배달 한도로 잡기보다 지연 재시도를 쓰라고 권한다(Recommended Approach: Delayed Retry).
6. **최소 한 번 데드레터링.** 고전적으로 클러스터에서 DLX 사용은 안전하지 않았다. 쿼럼 대기열은 내부 데드레터 소비자가 데드레터된 메시지를 발행자 확인을 켜고 대상 대기열에 발행하고, 확인을 받은 뒤에만 원래 대기열에서 확인(ack)한다. 기본 전략은 `at-most-once`다(Dead Lettering).
7. 켜는 법: 정책에서 `dead-letter-strategy`를 `at-least-once`로, `overflow`를 `reject-publish`로 두고(기본 `drop-head`이면 `at-most-once`로 되돌아간다), `dead-letter-exchange`를 정하고, `stream_queue` 기능 플래그를 켠다. `max-length`나 `max-length-bytes`도 두라고 권한다(Activating at-least-once Dead-Lettering, Limitations).
8. 주의: 메모리와 CPU를 더 쓴다. 대상 대기열이 오래 받지 못하면 원래 대기열이 데드레터된 메시지로만 찰 수 있다. 내부 소비자가 주기적으로 다시 시도하므로 DLX 대상 대기열에 중복이 생길 수 있다. 전략을 `at-most-once`로 바꾸면 아직 확인받지 못한 데드레터 메시지는 지워진다. 데드레터 메시지는 원래 전달 모드를 지키므로, 대상 대기열에서 재시작 뒤에도 남기려면 대상 대기열이 내구성 있고 메시지가 persistent여야 한다(Caveats).
9. **소비자 시간 초과(4.3부터).** 확인하지 않은 메시지를 정한 시간보다 오래 쥔 소비자의 메시지는 대기열로 돌아가 다른 소비자에게 다시 배달된다. AMQP 0.9.1에서는 소비자가 취소되거나 채널이 `precondition_failed`로 닫힌다. 소비자 인자·대기열 인자 `x-consumer-timeout`, 정책 키 `consumer-timeout`, 전역 `consumer_timeout`(밀리초)으로 정한다. 네트워크 분할로 소비자 노드에 닿지 않을 때는 `consumer_disconnected_timeout`(기본 60초)만큼 기다린 뒤 돌려준다(Consumer Timeout).
10. 발행자에게 확인된 메시지는 쿼럼 대기열을 맡은 노드의 과반이 영구히 사라지지 않는 한 잃지 않는다. 확인받지 못한 메시지에는 아무 안전도 보장하지 않는다(Data Safety).

## 내 생각
- 한도는 "넘으면" 데드레터한다. 한도를 3으로 두면 실패한 배달이 세 번까지는 다시 배달되고, 네 번째 실패에서 횟수가 4가 되어 DLQ로 간다.
- 최소 지연 10초, 최대 30초로 두면 실패 1·2·3회째에 10·20·30초를 기다린다. 지수가 아니라 선형이다.
- 소비자 시간 초과와 네트워크 분할로 돌아온 메시지는 `delivery-count`를 올리지 않으므로, 한도에 세어지지 않고 `failed` 유형의 지연도 받지 않는다. 이 둘로 생기는 재배달은 처리한 메시지 표 같은 앱 쪽 중복 막기에 기댈 수밖에 없다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]: 3절의 다시 넣기 한도, 선형 지연 재시도, 최소 한 번 데드레터링의 근거.
- [[데드레터 교환기(RabbitMQ)]]: 그 문서가 이 문서로 넘긴 쿼럼 대기열 데드레터링 설정.
