---
type: source
created: 2026-12-20
area: [operations]
subject: [ccs/computer-systems-organization]
tags: [company/amazon]
basis: claim
source_kind: originator
dc_type: Text
access: public
url: https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
creator: ["Marc Brooker"]
claim: 일시적 실패의 재시도는 상한이 있는 지수 백오프에 무작위 지터를 더해야 재시도 폭주를 막는다.
checked: 2026-12-26
---
# 지수 백오프와 지터(AWS)

> 한 줄 요약: 재시도 간격을 지수로 늘리되 상한을 두고, 무작위로 흩어 한꺼번에 몰리지 않게 하라는 AWS 글이다.

## 출처
- 저자·기관: Marc Brooker, AWS Architecture Blog
- 원제: Exponential Backoff And Jitter
- 날짜: 2015-03-04
- 같은 내용이 AWS Well-Architected REL05-BP03과 [[시간 제한·재시도·백오프(AWS)]]에 있다.

## 핵심
1. 지터 없는 지수 백오프는 클라이언트들이 같은 순간에 다시 몰려 서버 회복을 방해한다.
2. Full Jitter는 0부터 현재 상한 사이에서 무작위로 기다린다. 작업량과 시간 모두 크게 줄인다.
3. 지터 있는 백오프를 원격 클라이언트의 표준 방법으로 권한다. 재시도를 한 층에서만 하라는 권고는 이 글이 아니라 [[시간 제한·재시도·백오프(AWS)]]에 있다.

## 절별 요약
- 실험: 낙관적 동시성 제어(OCC)로 같은 행을 고치는 클라이언트를 모의실험으로 돌렸다. 경합하는 클라이언트가 N이면 시스템 전체 작업량은 N²로 는다.
- 백오프만 더하면 호출이 덩어리로 몰리는 것은 그대로라 경합이 크게 줄지 않는다.
- 지터를 더하면 처음 몰림 뒤로 호출이 거의 고른 속도가 된다. 클라이언트 100개가 경합할 때 지터로 호출 수가 절반 넘게 줄었다.
- 지터는 Full Jitter, Equal Jitter, Decorrelated Jitter 셋을 비교했다.
  - Equal Jitter는 백오프의 일부를 늘 남기고 작은 폭으로만 흩는다. 작업은 조금 더, 시간은 훨씬 더 걸렸다.
  - Decorrelated Jitter는 직전 무작위 값을 바탕으로 상한을 늘린다. 호출 수가 가장 많았다.
  - Full Jitter는 작업이 가장 적고 시간은 조금 더 걸렸다.
- 글은 지터 있는 백오프를 원격 클라이언트의 표준 방법으로 권한다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
- [[지수 백오프]]
