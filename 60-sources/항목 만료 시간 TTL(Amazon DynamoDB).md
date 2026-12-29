---
type: source
created: 2026-12-29
area: [operations, security]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html
creator: [Amazon Web Services]
claim: DynamoDB의 TTL은 항목마다 만료 시각을 두고 만료된 항목을 쓰기 처리량을 쓰지 않고 뒤에서 지우는데, 만료 뒤 보통 며칠 안에 지울 뿐 정확한 시각을 약속하지 않고, 지우기 전까지는 만료된 항목이 읽기와 쓰기 결과에 계속 나온다.
checked: 2026-12-29
---
# 항목 만료 시간 TTL(Amazon DynamoDB)

> 한 줄 요약: DynamoDB가 만료 시각이 지난 항목을 뒤에서 지우는 방식과 그 시점, 지우기 전 만료 항목의 처리, 스트림 기록을 적은 공식 문서다.

## 출처
- 원제: Using time to live (TTL) in DynamoDB; Computing time to live (TTL) in DynamoDB; Working with expired items and time to live (TTL) - Amazon DynamoDB Developer Guide
- 저자·기관: Amazon Web Services
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html , https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-before-you-start.html , https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ttl-expired-items.html (세 쪽의 본문. 코드 예제는 훑기만 함. 2026-12-29 읽음)
- 종류: 공식 문서(제품 문서). 이 제품의 동작의 근거로만 쓴다. 더 좋은 자료: 제품 동작은 이 문서가 원자료다. 만료 시간과 뒤에서 지우기의 일반 개념을 정한 표준은 찾지 않았다(확인 필요).

## 핵심
1. TTL은 항목마다 더는 필요 없는 때를 뜻하는 만료 시각을 정한다. DynamoDB는 만료된 항목을 만료 시각 뒤 며칠 안에 자동으로 지우고, 이때 쓰기 처리량을 쓰지 않는다(Using time to live (TTL) in DynamoDB).
2. 테이블에서 TTL을 켜고 만료 시각을 담을 속성 하나를 정한다. 값은 초 단위 Unix epoch 시각의 Number 형이어야 한다. Number가 아닌 TTL 속성은 TTL 처리가 무시한다(같은 쪽).
3. 만료된 항목은 시스템이 아무 때나 지울 수 있고, 보통 만료 뒤 며칠 안에 지운다. 지우기 전에 TTL 속성을 앞날로 바꾸거나 없애면 만료로 보지 않아 지우지 않는다. 문서는 만료 항목을 고칠 때 조건식으로 이미 지워졌는지 확인하라고 권한다(같은 쪽).
4. 만료되고 아직 지워지지 않은 항목은 거르지 않으면 뒤 처리가 지울 때까지 읽기와 쓰기 결과에 계속 나온다. Scan과 Query는 필터식으로 TTL 시각이 지금 이하인 항목을 걸러 낸다. 이 항목은 지워질 때까지 저장 비용과 읽기 비용에 들어간다(Working with expired items and time to live (TTL), Filter expired items from read operations).
5. TTL로 지운 항목은 보통의 삭제처럼 지역 보조 인덱스와 전역 보조 인덱스에서도 빠진다. DynamoDB Streams에는 사용자 삭제가 아니라 서비스 삭제로 들어가며, 스트림 기록의 userIdentity.type이 "Service", userIdentity.principalId가 "dynamodb.amazonaws.com"이다(Using time to live (TTL) in DynamoDB; Identifying deleted items in DynamoDB Streams).
6. TTL 삭제는 삭제가 일어난 리전의 스트림에서만 알아볼 수 있고, 전역 테이블의 다른 리전으로 복제된 TTL 삭제는 그 리전의 스트림에서 알아볼 수 없다. 전역 테이블 2019.11.21 판은 TTL 삭제를 모든 복제 테이블로 복제하고, 처음 삭제는 쓰기 용량을 쓰지 않지만 복제된 삭제는 복제 리전마다 복제 쓰기 단위를 쓰고 요금이 붙는다(Working with expired items and time to live (TTL); Using time to live (TTL) in DynamoDB).
7. 만료 시각은 초 단위 epoch여야 하고, 만료와 삭제의 대상이 되려면 5년보다 더 지난 과거여서는 안 된다. 최소 TTL 기간은 없어 지금부터 5분 뒤처럼 아무 앞날로 정할 수 있다. 문서의 예는 만든 시각이나 고친 시각에 90일을 더한다(Computing time to live (TTL) in DynamoDB).

## 주의
- 「며칠 안에」(within a few days)는 문서의 표현 그대로이며 상한 수치를 약속하지 않는다. 정해진 날에 반드시 지워야 하는 데이터(법정 파기 기한 등)를 TTL만으로 맞출 수 있다는 근거로 쓰지 않는다.

## 어디에 쓸까
- 삭제·보존 기간 설계의 근거: 만료와 실제 삭제 사이에 틈이 있고, 그 사이 읽기에서 걸러야 한다는 점.
