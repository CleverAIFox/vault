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
url: https://www.rabbitmq.com/docs/dlx
creator: ["RabbitMQ", "Broadcom"]
claim: RabbitMQ는 거부(requeue=false)·메시지 TTL 만료·대기열 길이 초과·쿼럼 대기열 배달 한도 초과의 네 경우에 메시지를 데드레터 교환기로 다시 발행하며, 기본으로는 발행자 확인 없이 다시 발행하므로 클러스터에서 안전이 보장되지 않는다(쿼럼 대기열은 최소 한 번 데드레터링을 지원한다).
checked: 2026-12-26
---
# 데드레터 교환기(RabbitMQ)

> 한 줄 요약: 처리하지 못한 메시지를 따로 정한 교환기(DLX)로 다시 발행하는 RabbitMQ 기능의 공식 문서다.

## 출처
- 기관: RabbitMQ(문서 원본 저작권 표기 Broadcom, Apache License 2.0)
- 원제: Dead Letter Exchanges (RabbitMQ 4.4 문서)
- 읽은 곳: rabbitmq.com 웹 쪽은 자동 요청 차단 확인 쪽이 떠 열지 못했다. 공식 저장소 rabbitmq/rabbitmq-website의 `versioned_docs/version-4.4/dlx.md`(마지막 변경 커밋 3d743a9, 2026-10-19) 전체를 읽었다(2026-12-26). 웹 쪽과 직접 대조하지는 못했다(「확인 필요」).

## 핵심
1. 데드레터가 되는 네 경우: (1) AMQP 1.0 `rejected` 결과, 또는 AMQP 0.9.1 `basic.reject`·`basic.nack`를 `requeue=false`로 보냄 (2) 메시지별 TTL 만료 (3) 대기열 길이 한도 초과로 떨어짐 (4) 쿼럼 대기열에 배달 한도(delivery-limit)보다 많이 돌아옴. 대기열 전체가 만료되면 그 안의 메시지는 데드레터되지 않는다(What is a Dead Letter Exchange).
2. DLX는 보통 교환기다. 정책(policy) 키 `dead-letter-exchange`, `dead-letter-routing-key`로 정한다. 앱이 하드코딩한 `x-arguments`는 앱을 다시 배포하지 않고는 바꿀 수 없어 "strongly recommended against"라고 적는다. 둘 다 있으면 인자가 정책을 이긴다(How Dead Lettering is Configured).
3. 기본으로 데드레터 메시지는 내부적으로 발행자 확인 없이 다시 발행된다. 그래서 클러스터에서 DLX 사용은 안전이 보장되지 않는다. 원래 대기열에서는 DLX 대상 대기열로 발행한 즉시 지워지므로, 대상 대기열이 받지 못하면 메시지를 잃을 수 있다. 쿼럼 대기열은 확인을 켠 최소 한 번 데드레터링을 지원한다(Safety, Re-Publishing with Publisher Confirms).
4. 일시적 실패 뒤 재시도를 위해 데드레터 고리(거부 → TTL 대기열 → 원래 대기열)를 쓰는 흔한 방식보다, 쿼럼 대기열의 기본 지연 재시도(delayed retry)를 권한다. 데드레터링은 배달 한도를 넘는 것처럼 아예 처리할 수 없는 메시지에 맞는 도구로 남는다(Delayed Retries).

## 절별 요약
- 라우팅: 대기열에 데드레터 라우팅 키를 정했으면 그 키로, 아니면 원래 발행 때의 라우팅 키(CC 포함)로 DLX에 보낸다.
- DLX가 메시지를 데드레터할 때 없으면 메시지는 조용히 버려진다. 대기열 선언 때는 없어도 되지만 그때까지는 있어야 한다.
- 권한: 대기열의 configure 권한에 더해 그 대기열 read, DLX write 권한이 필요하다. 대기열 선언 때 검사한다.
- 고리 감지: 같은 메시지가 같은 대기열에 두 번 오는 고리가 생기면, 고리 전체에 거부가 없었을 때 메시지를 버린다.
- 헤더: 데드레터될 때마다 기록이 남는다. AMQP 0.9.1은 `x-death` 배열(최근 것이 맨 앞, 대기열·이유별 `count`), AMQP 1.0은 `x-opt-deaths`. 처음 데드레터 때 `x-first-death-*`, 이후 `x-last-death-*`를 고친다.
- 이유 값: `rejected`, `expired`, `maxlen`, `delivery_limit`.
- 데드레터될 때 원래 TTL은 지운다(다른 대기열에서 다시 만료되지 않게). 원래 값은 `original-expiration`(0.9.1) 또는 `ttl`(1.0)로 남긴다.

## 내 생각
- RabbitMQ의 "데드레터 큐"는 대기열 자체가 아니라 DLX와 거기 묶은 대기열이다. SQS DLQ처럼 "정해진 수신 횟수 뒤 옮김"은 네 경우 가운데 쿼럼 대기열 배달 한도 하나에 해당한다.
- 앱이 직접 재시도를 세고 실패하면 DLX로 보내는 설계라면, 보내는 방법은 `requeue=false` 거부다. 그 메시지를 잃지 않으려면 원래 대기열이 쿼럼 대기열이고 최소 한 번 데드레터링을 켜야 한다(설정은 [[쿼럼 대기열(RabbitMQ)]]에 있다).

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]: 3절 "3번 시도가 다 실패한 작업은 DLQ로 보낸다"의 실행 방법(`requeue=false` 거부와 정책 키)과 위험(기본 설정은 확인 없이 다시 발행해 잃을 수 있음).
- [[DLQ]]: 비교 자료. SQS DLQ는 수신 횟수로만 옮기지만 RabbitMQ는 거부·TTL·길이 초과·배달 한도 네 경우다.
