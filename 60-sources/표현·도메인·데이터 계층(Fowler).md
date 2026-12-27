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
url: https://martinfowler.com/bliki/PresentationDomainDataLayering.html
creator: ["Martin Fowler"]
claim: 정보 시스템은 표현, 도메인 논리, 데이터 접근으로 나누고 표현은 도메인에, 도메인은 데이터 원천에 의존하게 한다. 다만 이 계층은 작은 단위에만 쓰고, 큰 시스템의 최상위는 도메인별 모듈로 나눈다.
checked: 2026-12-26
---
# 표현·도메인·데이터 계층(Fowler)

> 한 줄 요약: 표현·도메인·데이터 세 계층 나누기는 주의를 좁히려고 쓰는 것이고, 큰 시스템에서는 최상위를 도메인 모듈로 나눈 뒤 모듈 안에서 계층을 나누라는 짧은 글이다.

## 출처
- 저자·기관: Martin Fowler, bliki 「PresentationDomainDataLayering」
- 날짜: 2015-08-26(페이지에 "26 August 2015"로 적혀 있다)
- 읽은 곳: https://martinfowler.com/bliki/PresentationDomainDataLayering.html (저자 누리집, 2026-12-26). 짧은 글 전체를 읽었다. 쪽·절 번호가 없어 문단 차례로 적는다.

## 핵심
1. 정보 위주 프로그램을 "presentation (UI), domain logic (aka business logic), and data access"로 나눈다. 가장 큰 이득은 주의 범위를 줄이는 것이고, 저자는 "The reduced scope of attention reason is sufficient on its own."이라고 적는다. 데이터 원천을 갈아 끼우는 이유는 자주 들지만 실제로 하는 경우는 드물게 듣는다고 덧붙인다.
2. 의존 방향: "presentation depends on the domain, which then depends on the data source." 도메인과 데이터 사이에 매퍼를 두는 흔한 변형이 있고, 이것을 흔히 육각형 아키텍처라고 부른다고 적는다.
3. 이 패턴은 "should only be applied at a relatively small granularity"이다. 계층이 너무 커지면 최상위를 도메인 중심 모듈로 나누고 각 모듈 안을 계층으로 나눈다. view-model-data를 최상위 이름공간으로 쓰는 틀은 작은 시스템에서만 괜찮다고 본다.

## 절별 요약
- 세 계층을 하나의 패턴으로 볼 수도, 표현-도메인과 도메인-데이터 두 패턴의 합으로 볼 수도 있다. 저자는 둘의 합으로 본다.
- 서비스 계층 같은 층을 더 넣어도 된다. 핵심 분리는 그대로 남는다.
- 계층은 논리 계층이고 물리 티어가 아니다. 한 기계에서 돌아도 된다.
- 계층별로 팀을 나누는 것은 안티패턴이다. "Developers don't have to be full-stack but teams should be."

## 내 생각
- 실무자의 짧은 견해 글이다. 근거로 든 연구나 수치는 없다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처). 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
