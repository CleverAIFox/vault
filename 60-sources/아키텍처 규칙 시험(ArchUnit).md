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
url: https://www.archunit.org/userguide/html/000_Index.html
creator: [ArchUnit]
claim: ArchUnit은 Java 바이트코드를 읽어 패키지·클래스 의존, 계층, 순환 의존 같은 아키텍처 규칙을 보통 단위 시험 틀에서 자동 시험한다. 이미 있는 위반은 FreezingArchRule로 기록해 두고 새 위반만 보고할 수 있다.
checked: 2026-12-26
---
# 아키텍처 규칙 시험(ArchUnit)

> 한 줄 요약: 계층·양파(육각형) 구조와 순환 금지를 Java 단위 시험으로 검사하는 라이브러리의 사용자 안내서다.

## 출처
- 저자·기관: ArchUnit 프로젝트, 「ArchUnit User Guide」
- 판: 안내서 머리에 "version 1.5.1"
- 읽은 곳: https://www.archunit.org/userguide/html/000_Index.html (공식 안내서, 2026-12-26)
- 읽은 범위: 1장(Introduction), 4.6절(Layer Checks), 4.7절(Cycle Checks), 8.1절(Architectures), 8.3절 앞머리(Modularization Rules), 8.6절(Freezing Arch Rules). 나머지 절은 목차만 보았다.

## 핵심
1. "ArchUnit is a free, simple and extensible library for checking the architecture of your Java code." 패키지와 클래스 사이 의존, 계층과 조각(slice), 순환 의존 등을 Java 바이트코드를 읽어 검사하고, 아무 Java 단위 시험 틀로 돌린다(1장).
2. 계층 검사 예: `layeredArchitecture().consideringAllDependencies()`로 Controller·Service·Persistence 계층을 정의하고 `.whereLayer("Service").mayOnlyBeAccessedByLayers("Controller")`처럼 접근을 제한한다. 순환 검사 예: `slices().matching("com.myapp.(*)..").should().beFreeOfCycles()`(4.6절, 4.7절).
3. 기존 위반 다루기: 위반이 너무 많아 한 번에 고칠 수 없을 때, `FreezingArchRule`이 기존 위반을 `ViolationStore`에 기록하고 다음 실행부터 새 위반만 보고한다. 위반을 고치면 저장된 위반 수를 자동으로 줄여 되돌아가지 않게 한다. 기본값으로 줄 번호는 무시한다(8.6절).

## 절별 요약
- 8.1.2절 양파 아키텍처("also known as "Hexagonal Architecture" or "Ports and Adapters""): `onionArchitecture()`로 domainModels, domainServices, applicationServices, adapter 패키지를 정한다. 도메인에서 애플리케이션 패키지로 의존하면 안 되고, 어댑터끼리 의존하면 안 되며, 도메인과 애플리케이션 패키지는 어떤 어댑터에도 의존하면 안 된다.
- 8.3절: ArchUnit은 Java Platform Module System과 경쟁하려는 것이 아니라고 적는다. JPMS는 컴파일 때 검사하고 ArchUnit은 시험 때 검사한다.

## 내 생각
- 도구 문서다. 아키텍처 규칙을 시험으로 지키면 효과가 있다는 근거는 이 안내서에 없다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처)의 경계 시험. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
