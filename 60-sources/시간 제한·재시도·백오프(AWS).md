---
type: source
created: 2026-12-25
area: [operations]
subject: [ccs/computer-systems-organization, ccs/networks]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
url: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
creator: ["Marc Brooker"]
claim: 원격 호출에는 시간 제한을 두고, 재시도는 스택의 한 곳에서 멱등 API에만, 상한 있는 지수 백오프와 지터로 한다.
checked: 2026-12-25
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
- 시간 제한 값은 리전 안이면 하위 서비스 지연의 백분위수에서 고른다. 예를 들어 p99.9를 쓴다.
- 층마다 재시도하면 곱으로 늘어난다. 다섯 층이 저마다 3번 재시도하면 데이터베이스 부하가 243배가 된다.
- 회로 차단기만 믿지 말고 클라이언트마다 토큰 버킷으로 재시도를 묶는다.
- 지터는 몰린 재시도를 흩는다. 얼마나 흩을지는 [[지수 백오프와 지터(AWS)]]를 가리킨다.
- 주기 작업에도 지터를 쓰되, 호스트마다 같은 값을 써서 부하 모양을 추적할 수 있게 한다.

## 어디에 쓸까
- [[지수 백오프]]
- [[maat 판단 보류와 재시도 정책]]
