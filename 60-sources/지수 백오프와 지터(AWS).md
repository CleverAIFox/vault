---
type: source
created: 2026-12-20
area: [operations]
subject: [ccs/computer-systems-organization]
tags: []
basis: claim
dc_type: Text
access: public
url: https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
claim: 일시적 실패의 재시도는 상한이 있는 지수 백오프에 무작위 지터를 더해야 재시도 폭주를 막는다.
checked: 2026-12-20
archive:
---
# 지수 백오프와 지터(AWS)

> 한 줄 요약: 재시도 간격을 지수로 늘리되 상한을 두고, 무작위로 흩어 동시에 몰리지 않게 하라는 AWS의 정석.

## 출처
- 저자·기관: Marc Brooker, AWS Architecture Blog. 같은 내용이 AWS Well-Architected REL05-BP03과 Amazon Builders' Library에 있다

## 핵심 세 줄
1. 지터 없는 지수 백오프는 클라이언트들이 같은 순간에 다시 몰려 서버 회복을 방해한다.
2. Full Jitter는 0부터 현재 상한 사이에서 무작위로 기다린다. 작업량과 시간 모두 크게 줄인다.
3. 재시도는 한 층에서만, 일시적 오류에만, 최대 횟수를 두고 한다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
