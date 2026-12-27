---
type: source
created: 2026-12-25
area: [operations]
subject: [ccs/computer-systems-organization, ccs/networks]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
creator: ["Marc Brooker"]
claim: 원격 호출에는 시간 제한을 두고, 재시도는 스택의 한 곳에서 멱등 API에만, 상한 있는 지수 백오프와 지터로 한다.
checked: 2026-12-27
---
# 시간 제한·재시도·백오프(AWS)

> 한 줄 요약: 시간 제한, 재시도, 백오프 세 도구를 언제 어떻게 쓰는지 적은 Amazon Builders' Library 글이다.

## 출처
- 저자: Marc Brooker(AWS)
- 원제: Timeouts, retries, and backoff with jitter
- 날짜: 2019-12-05
- 옛 주소 aws.amazon.com/builders-library/는 지금 builder.aws.com으로 넘어간다.

## 핵심
1. 모든 원격 호출에는 연결 시간 제한과 요청 시간 제한을 둔다.
2. 재시도는 과부하를 키우므로 횟수를 묶고, 상한 있는 지수 백오프를 쓴다.
3. 재시도는 스택의 한 곳에서, 멱등 API에만, 서버 오류에만 한다.

## 절별 요약
- 시간 제한 값 고르기(Timeouts): 너무 길면 기다리는 동안 자원을 쓰므로 쓸모가 줄고, 너무 짧으면 재시도가 늘어 하위 서비스 부하와 지연이 커지며, 하위 지연이 조금만 늘어도 모든 요청이 재시도되어 전면 장애가 될 수 있다.
- 리전 안 호출이면 하위 서비스의 지연 지표에서 시작한다. 받아들일 거짓 시간 초과 비율(예: 0.1%)을 고르고, 그에 맞는 하위 서비스 지연 백분위(이 예에서 p99.9)를 시간 제한으로 쓴다.
- 이 방법이 안 맞는 경우 둘: 인터넷처럼 네트워크 지연이 큰 클라이언트는 그럴듯한 최악의 네트워크 지연을 더한다. p99.9가 p50에 가까운, 지연 폭이 좁은 서비스는 여유(padding)를 더해 작은 지연 증가가 대량 시간 초과로 번지지 않게 한다.
- 시간 제한이 DNS나 TLS 핸드셰이크 같은 모든 원격 호출을 덮지 않는 구현이 있다. 저자는 새 보안 연결을 맺는 시간까지 20밀리초 제한에 들어가 배포 직후에만 시간 초과가 났던 사례를 든다. 검증된 클라이언트에 내장된 시간 제한을 쓰는 편을 권한다.
- 층마다 재시도하면 곱으로 늘어난다. 다섯 층이 저마다 3번 재시도하면 데이터베이스 부하가 243배가 된다.
- 회로 차단기만 믿지 말고 클라이언트마다 토큰 버킷으로 재시도를 묶는다.
- 지터는 몰린 재시도를 흩는다. 얼마나 흩을지는 [[지수 백오프와 지터(AWS)]]를 가리킨다.
- 주기 작업에도 지터를 쓰되, 호스트마다 같은 값을 써서 부하 모양을 추적할 수 있게 한다.

## 어디에 쓸까
- [[지수 백오프]]
- [[maat 판단 보류와 재시도 정책]]
