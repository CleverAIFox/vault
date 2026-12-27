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
url: https://martinfowler.com/articles/microservice-trade-offs.html
creator: ["Martin Fowler"]
claim: 마이크로서비스는 강한 모듈 경계, 독립 배포, 기술 다양성을 주는 대신 분산, 최종 일관성, 운영 복잡도의 비용을 치른다. 모놀리스로 복잡도를 다룰 수 있으면 마이크로서비스를 쓰지 않는다.
checked: 2026-12-26
---
# 마이크로서비스의 득실(Fowler)

> 한 줄 요약: 마이크로서비스의 이득 셋과 비용 셋을 나란히 놓고, 복잡한 시스템에서만 비용을 갚는다고 보는 글이다.

## 출처
- 저자·기관: Martin Fowler, 「Microservice Trade-Offs」
- 날짜: 2015-07-01(페이지에 "01 July 2015")
- 읽은 곳: https://martinfowler.com/articles/microservice-trade-offs.html (저자 누리집, 2026-12-26). 요약 목록과 여섯 절의 요지, 맺음 부분을 읽었다. 각 절 안의 예와 그림은 자세히 읽지 않았다.

## 핵심
1. 이득: Strong Module Boundaries, Independent Deployment, Technology Diversity. 비용: Distribution, Eventual Consistency, Operational Complexity.
2. 강한 모듈 경계: "with a monolithic system, it's usually pretty easy to sneak around the barrier." 서비스로 나누면 경계가 단단해진다. 그러나 이론상 마이크로서비스가 모놀리스보다 강한 경계를 가질 이유는 없다고도 적고, "This advantage becomes a handicap if you don't get your boundaries right."라고 덧붙인다(「Strong Module Boundaries」).
3. 분산의 비용: "distributed software has a major disadvantage, the fact that it's distributed." 원격 호출은 느리고 실패할 수 있다(「Distribution」). 분산된 데이터 관리 때문에 최종 일관성 문제가 생긴다(「Eventual Consistency」). 수십 개 서비스를 다루려면 지속적 전달이 키우는 자동화와 협업이 꼭 필요하다(「Operational Complexity」).

## 절별 요약
- 맺음: 모놀리스와 마이크로서비스는 단순한 둘 중 하나가 아니다. "Microservice Premium" 때문에 복잡한 시스템에서만 이득이 난다. 팀의 수준과 협업이 마이크로서비스 여부보다 영향이 크다고 적는다.

## 내 생각
- 실무자의 견해 글이다. 효과를 잰 연구는 인용하지 않는다.
- 같은 저자의 [[모놀리스 먼저(Fowler)]]와 짝이다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처). 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
