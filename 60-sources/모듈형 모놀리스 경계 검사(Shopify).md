---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://shopify.engineering/shopify-monolith
creator: ["Philip Müller"]
claim: Shopify는 실행 중 호출 그래프 분석(Wedge)이 느리고 잡음이 많아, 상수 참조를 보는 정적 분석 도구 Packwerk로 바꾸고 PR 단계에서 의존 그래프와 캡슐화를 깨는 변경을 막는다. 2020년 기준 37개 구성 요소 가운데 약 3분의 1에 쓴다.
checked: 2026-12-26
---
# 모듈형 모놀리스 경계 검사(Shopify)

> 한 줄 요약: 모듈형 모놀리스 작업 1년여 뒤, 무엇이 안 되었고 Packwerk로 경계를 어떻게 지키는지 적은 Shopify의 2020년 후속 글이다.

## 출처
- 저자·기관: Philip Müller, Shopify Engineering 블로그, 「Under Deconstruction: The State of Shopify's Monolith」
- 날짜: 2020-09-16(페이지에 "Sep 16, 2020")
- 읽은 곳: https://shopify.engineering/shopify-monolith (회사 공식 블로그, 2026-12-26). 글 전체를 읽었다. 쪽·절 번호가 없다.

## 핵심
1. Packwerk는 실행 중 호출이 아니라 상수 참조를 보는 정적 분석 도구다. 몇 분 안에 끝나 PR마다 돌릴 수 있고, 병합 전에 "reject changes that break the dependency graph or component encapsulation"한다.
2. 규모: 핵심 모놀리스는 "over 2.8 million lines of Ruby code and 500,000 commits"이고, 구성 요소는 37개이며, Packwerk는 그 가운데 약 3분의 1에 쓴다.
3. 안 된 것: 구성 요소 인터페이스 꼴을 통일하라고 밀어붙인 것은 "didn't increase developer ability or motivation"했다. Wedge의 호출 그래프 분석은 한 시간 넘게 걸리고 결과가 자주 쓸모없었다. 초기 의존 그래프에서는 구성 요소마다 나머지의 절반 넘게에 의존했고 순환 의존이 많았다.

## 절별 요약
- 아직 끝나지 않았지만 이미 이득을 본다고 적는다("While we're far from finished, we already reap the benefits of our work.").
- 이 규모의 리팩터링은 작은 작업과 완전히 다르게 다뤄야 하고, 결국 보통 개발자의 행동을 바꾸는 일이라고 본다. 목표는 개발자가 실제보다 훨씬 작은 앱에서 일하는 느낌을 받는 것이다.
- 장기 목표: "Total acyclicity is the long term goal."

## 내 생각
- 한 회사의 경험담이다. Packwerk 도입 뒤 개발 속도 같은 효과 수치는 이 글에 없다.
- 앞 글은 [[모듈형 모놀리스 설계(Shopify)]]다.
