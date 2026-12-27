---
type: source
created: 2026-12-26
area: [architecture, testing]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.spring.io/spring-modulith/reference/verification.html
creator: [Spring Modulith]
claim: Spring Modulith의 ApplicationModules.verify()는 모듈 사이 순환이 없는지, 다른 모듈의 내부 패키지를 참조하지 않는지, 선택적으로 허락한 모듈에만 의존하는지를 검사하고 위반이 있으면 예외를 던진다.
checked: 2026-12-26
---
# 애플리케이션 모듈 구조 검증(Spring Modulith)

> 한 줄 요약: 한 Spring Boot 앱 안의 모듈 경계를 시험 한 줄로 검사하는 기능의 참조 문서다.

## 출처
- 저자·기관: Spring Modulith 프로젝트, 참조 문서 「Verifying Application Module Structure」
- 판: Spring Modulith 2.2.0(페이지에 표시된 판)
- 읽은 곳: https://docs.spring.io/spring-modulith/reference/verification.html (공식 문서, 2026-12-26). 이 페이지 전체를 읽었다. 링크된 「Fundamentals」(내부 패키지, 열린 모듈, 이름 붙은 인터페이스의 정의)는 원문 못 읽음.

## 핵심
1. `ApplicationModules.of(Application.class).verify();`로 검사한다.
2. 검사 규칙 셋: 모듈 사이에 순환이 없어 의존이 방향 있는 비순환 그래프여야 한다. 다른 모듈의 내부 패키지에 있는 타입을 참조하면 거부한다(열린 모듈의 내부는 허용). 선택 사항으로 `@ApplicationModule(allowedDependencies = …)`를 정하면 거기 없는 모듈로의 의존을 거부한다.
3. `verify()`는 위반이 있으면 예외를 던진다. 먼저 걸러 보려면 `detectViolations()`로 위반을 받아 `filter(…)` 뒤 `throwIfPresent()`한다.

## 절별 요약
- `VerificationOptions`로 검사를 더할 수 있다. 예로 jMolecules의 `JMoleculesArchitectureRules.ensureHexagonal(VerificationDepth.STRICT)`를 더해 육각형 아키텍처 규칙을 검사한다.
- jMolecules ArchUnit 라이브러리가 있으면 그 DDD·아키텍처 규칙을 자동으로 함께 돌린다고 적는다.

## 내 생각
- Java·Spring 전용 도구 문서다. 효과의 근거는 없다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처)의 경계 시험. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
