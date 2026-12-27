---
type: source
created: 2026-12-25
area: [operations]
subject: [ccs/software-and-its-engineering, ccs/computer-systems-organization]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://sre.google/sre-book/automation-at-google/
creator: ["Niall Murphy", "John Looney", "Michael Kacirek"]
claim: 자동화의 첫째 가치는 일관성이고, 잘 정의된 범위에서만 써야 하며, 쓰는 사람이 만든 도구가 가장 잘 돈다.
checked: 2026-12-26
---
# Google 자동화의 진화(Murphy)

> 한 줄 요약: Google SRE 책 7장이다. 자동화가 주는 것과 자동화가 일을 키운 사례를 함께 적는다.

## 출처
- 저자: Niall Murphy, John Looney, Michael Kacirek. 편집 Betsy Beyer
- 원제: The Evolution of Automation at Google (Site Reliability Engineering 7장)
- 연도: 웹판 페이지의 저작권 표기가 2017년이다("Copyright © 2017 Google, Inc. Published by O'Reilly Media, Inc."). 종이책 『Site Reliability Engineering: How Google Runs Production Systems』(Beyer·Jones·Petoff·Murphy 엮음)는 Google Research 출판물 페이지(https://research.google/pubs/site-reliability-engineering-how-google-runs-production-systems/)에 2016년 O'Reilly 책으로 올라 있다.
- 확인 범위: 2026-12-25에 웹판 본문 앞쪽 약 4만 자를 읽었고, 2026-12-26에 장 끝(Recommendations 절과 상자 글 Automation: Enabling Failure at Scale)까지 읽었다.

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
- 전문화(The Inclination to Specialize): 자동화를 능력(정확도), 지연(단계를 얼마나 빨리 실행하나), 관련성(실제 과정 중 자동화가 덮는 비율)으로 본다. "The most functional tools are usually written by those who use them."
- 서비스별 기동(Service-Oriented Cluster-Turnup): 지연이 낮고 정확한 기동 과정을 얻었고, 변경 속도와 팀·서비스 수가 해마다 두 배로 늘어도 그 과정이 유지됐다.
- 신뢰성(Reliability Is the Fundamental Feature): 자동화가 일상 일을 덮을수록 사람은 연습을 잃어, 자동화가 실패하면 시스템을 다루지 못한다. "Reliability is the fundamental feature"
- 실패 사례(상자 글): 지울 기계 집합이 비어 있었는데 빈 집합을 "everything"을 뜻하는 특수값으로 썼다. 그래서 거의 모든 colo 기계를 Diskerase로 보냈다. 다시 설치하는 데 이틀 가까이 걸렸고, 그 뒤 속도 제한 같은 점검을 넣고 해체 흐름을 멱등으로 바꿨다.

## 내 생각
- vault의 노트 검사기는 노트를 쓰는 사람이 만들고 고친다. 이 장 전문화 절의 교훈과 맞는다.

## 어디에 쓸까
- [[증분 처리]]
- 보존(2026-12-27 조사, 지금 기대는 노트·ADR 없음). 꺼내 볼 때: 어떤 일을 자동화할지 범위를 정할 때(예: CleverAIFox/aind#115 개선 제안함의 자동 몫).
