---
type: source
created: 2026-12-25
area: [operations]
subject: [ccs/computer-systems-organization]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
creator: ["Amazon Web Services"]
claim: 처리에 실패한 메시지를 정해진 수신 횟수 뒤 별도 대기열(DLQ)로 옮겨 따로 살피며, 보존 기간은 원래 대기열보다 길게 둔다.
checked: 2026-12-26
---
# SQS 배달 못 한 메시지 대기열(AWS)

> 한 줄 요약: 처리에 실패한 메시지를 옆 대기열로 빼 두는 SQS 기능의 설명서다.

## 출처
- 기관: Amazon Web Services
- 원제: Using dead-letter queues in Amazon SQS (Amazon SQS Developer Guide)
- 다시 보내기는 같은 설명서의 Learn how to configure a dead-letter queue redrive in Amazon SQS(https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html)에서 읽었다(2026-12-26).

## 핵심
1. 원래 대기열은 처리하지 못한 메시지를 DLQ로 보내 따로 떼어 살피게 한다.
2. `maxReceiveCount`는 메시지를 DLQ로 옮기기 전에 받을 수 있는 횟수다.
3. DLQ 보존 기간은 원래 대기열보다 길게 둔다.

## 절별 요약
- DLQ는 원래 대기열과 같은 계정, 같은 리전에 있어야 한다.
- `maxReceiveCount`를 1로 두면 한 번 실패로 바로 옮긴다. 재시도할 만큼 높게 둔다.
- 재드라이브 허용 정책으로 어느 대기열이 이 DLQ를 쓸지 정한다. 기본은 모두 허용이다.
- 메시지나 작업 순서가 중요하면 FIFO 대기열에 DLQ를 쓰지 않는다.
- 표준 대기열은 처음 넣은 시각으로 만료를 센다. DLQ로 옮겨도 시계가 다시 돌지 않는다. 원래 대기열에 1일 있었고 DLQ 보존이 4일이면, DLQ에서는 3일만 남는다.
- FIFO 대기열은 옮길 때 시각을 새로 매긴다.
- 다시 보내기(redrive)는 기본으로 DLQ의 메시지를 원래 대기열(source queue)로 옮긴다. 종류가 같은 다른 대기열을 목적지로 정할 수도 있다("By default, dead-letter queue redrive moves messages from a dead-letter queue to a source queue.").
- 다시 보낸 메시지는 새 메시지로 친다. 새 `messageID`와 `enqueueTime`을 받고 보존 기간도 새로 센다.

## 어디에 쓸까
- [[DLQ]]
