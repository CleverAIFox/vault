---
type: source
created: 2026-12-25
area: [operations]
subject: [ccs/software-and-its-engineering, ccs/computer-systems-organization]
tags: [company/google]
dc_type: Text
access: public
basis: claim
url: https://sre.google/sre-book/automation-at-google/
creator: ["Niall Murphy", "John Looney", "Michael Kacirek"]
claim: 자동화의 첫째 가치는 일관성이고, 잘 정의된 범위에서만 써야 하며, 쓰는 사람이 만든 도구가 가장 잘 돈다.
checked: 2026-12-25
---
# Google 자동화의 진화(Murphy 2017)

> 한 줄 요약: Google SRE 책 7장이다. 자동화가 주는 것과 자동화가 일을 키운 사례를 함께 적는다.

## 출처
- 저자: Niall Murphy, John Looney, Michael Kacirek. 편집 Betsy Beyer
- 원제: The Evolution of Automation at Google (Site Reliability Engineering 7장)
- 연도: 웹판 페이지의 저작권 표기가 2017년이다. 종이책 연도는 확인 필요다.
- 확인 범위: 2026-12-25에 웹판 본문 앞쪽 약 4만 자를 읽었다. 뒤쪽은 읽지 못했다.

## 핵심
1. 사람은 같은 일을 똑같이 되풀이하지 못하므로 자동화의 첫째 가치는 일관성이다.
2. 자동화는 범위가 잘 정해진 곳에서만 써야 한다. 나쁜 상황을 더 키울 수 있다.
3. 도구는 그 도구를 쓰는 사람이 만들 때 가장 잘 돈다.

## 절별 요약
- 플랫폼: 잘 만든 자동화는 넓힐 수 있고, 버그를 한 곳에서 한 번 고친다.
- 빠른 수리: 자주 돌고 성공하는 자동화는 흔한 고장의 수리 시간을 줄인다.
- 자동화 단계: 자동화 없음에서 시작해 자동화가 필요 없는 시스템까지 단계를 둔다.
- 따로 관리하는 기동 자동화는 시스템이 바뀌면서 썩는다(bit rot).
- 실패 사례: Bigtable 디스크를 고르는 가정 하나로 자동화가 한 클러스터의 자료를 지웠다.
- 성공 사례: Ads MySQL 장애 조치 데몬은 95%의 경우 30초 안에 넘겼다.

## 내 생각
- vault의 노트 검사기는 노트를 쓰는 사람이 만들고 고친다. 이 장의 마지막 교훈과 맞는다.

## 어디에 쓸까
- [[증분 처리]]
