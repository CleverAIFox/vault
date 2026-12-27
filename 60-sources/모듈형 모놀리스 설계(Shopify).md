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
url: https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity
creator: ["Kirsten Westeinde"]
claim: Shopify는 커진 Rails 모놀리스를 마이크로서비스로 쪼개지 않고, 코드를 실제 업무 개념별 구성 요소로 다시 묶고 경계 위반을 도구로 잡는 모듈형 모놀리스로 바꾸기로 했다.
checked: 2026-12-26
---
# 모듈형 모놀리스 설계(Shopify)

> 한 줄 요약: 한 코드베이스를 유지하되 도메인 사이 경계를 엄격히 지키는 모듈형 모놀리스로 가기로 한 Shopify의 2019년 사례 글이다.

## 출처
- 저자·기관: Kirsten Westeinde, Shopify Engineering 블로그, 「Deconstructing the Monolith: Designing Software that Maximizes Developer Productivity」
- 날짜: 2019-02-21(페이지에 "Feb 21, 2019")
- 읽은 곳: https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity (회사 공식 블로그, 2026-12-26). 글 전체를 읽었다. 쪽·절 번호가 없어 내용 차례로 적는다.

## 핵심
1. 모듈형 모놀리스를 "there are strictly enforced boundaries between different domains"인 한 애플리케이션으로 정의하고, 마이크로서비스 대신 이쪽으로 가기로 했다. 마이크로서비스는 배포 파이프라인, 네트워크 지연, 큰 리팩터링 때의 조율 비용이 든다고 보았다.
2. 겪은 문제: 겉보기에 작은 변경이 관계없는 시험 실패를 줄줄이 일으켰고(배송료 논리와 세금 논리가 얽힘), 시험은 쓰기 어렵고 CI에서 느렸으며, 새 개발자는 배송 기능 하나를 내려고 주문 생성과 결제 처리까지 알아야 했다.
3. 경계를 잡는 방법: 코드를 Rails 개념(모델, 컨트롤러)이 아니라 실제 개념(주문, 배송, 재고, 청구)별로 다시 묶었다. 사내 도구 Wedge가 CI에서 Ruby tracepoint로 호출 그래프를 만들어, 다른 구성 요소의 비공개 코드 호출과 데이터 결합 같은 경계 위반을 구성 요소별로 보여 준다.

## 절별 요약
- 규모: Rails 코드베이스 가운데 매우 큰 편이고, 10년 넘게 "more than a thousand developers"가 작업했다고 적는다. 줄 수나 구성 요소 수는 이 글에 없다.
- 2017년 초 작은 팀을 꾸렸고, Ruby 클래스 약 6,000개를 표에 적어 구성 요소에 나눴다. 파일 재배치는 스크립트로 만든 큰 PR 하나로 냈고, 그 때문에 GitHub에서 파일 이력이 끊겼다고 적는다.
- 계획: 구성 요소가 명시적으로 의존을 밝힌 다른 구성 요소만 불러오게 해, 밝히지 않은 접근은 실행 중 오류가 나게 할 생각이라고 적는다.
- 맺음: 시스템 초기에는 아키텍처가 없는 것이 가장 나은 경우가 많고, 기능을 내는 속도가 떨어지기 시작할 때 설계에 투자하라고 한다. Fowler의 「MonolithFirst」를 인용한다.

## 내 생각
- 한 회사의 경험담이다. 효과를 잰 수치는 이 글에 없다. 뒤 글 [[모듈형 모놀리스 경계 검사(Shopify)]]가 Wedge를 버린 경위를 적는다.
