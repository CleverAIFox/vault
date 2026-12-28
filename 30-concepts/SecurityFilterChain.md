---
type: concept
created: 2026-12-28
area: ["security", "construction"]
subject: ["ccs/security-and-privacy", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["보안 필터 체인", "시큐리티 필터 체인"]
en_label: "SecurityFilterChain"
definition: "FilterChainProxy가 현재 요청에 어떤 Spring Security Filter 인스턴스를 불러야 할지 정하는 데 쓰는 Spring Security의 구성 요소다."
scope_note: "SecurityFilterChain은 여러 개 둘 수 있고, FilterChainProxy는 처음으로 맞는 하나만 부른다. 각각 따로 구성하며, 특정 요청을 무시하려면 보안 필터가 하나도 없는 체인도 둘 수 있다."
broader_partitive: ["[[스프링 시큐리티]]"]
related: ["[[필터(서블릿)]]"]
derives_from: ["[[Spring Security 참조 문서(Spring)]]"]
---
# SecurityFilterChain

> 한 줄 요약: 요청마다 어떤 보안 필터를 거칠지 정해 둔 Spring Security의 필터 묶음이다.

## 정의
- FilterChainProxy가 현재 요청에 어떤 Spring Security Filter 인스턴스를 불러야 할지 정하는 데 쓰는 Spring Security의 구성 요소다. [[Spring Security 참조 문서(Spring)]]의 「Servlet Architecture: SecurityFilterChain」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-security/reference/servlet/architecture.html#servlet-securityfilterchain).

## 헷갈리는 것·비교
- SecurityFilterChain은 여러 개 둘 수 있고, FilterChainProxy는 처음으로 맞는 하나만 부른다. 각각 따로 구성하며, 특정 요청을 무시하려면 보안 필터가 하나도 없는 체인도 둘 수 있다.

## 관계
- 상위(부분): [[스프링 시큐리티]]. 자료: 같은 쪽이 Spring Security의 서블릿 지원이 FilterChainProxy에 들어 있고 FilterChainProxy가 SecurityFilterChain을 거쳐 여러 Filter에 위임한다고 적는다.
- 관련: [[필터(서블릿)]]. 자료: 같은 쪽이 체인에 든 보안 필터를 Filter 인스턴스로, FilterChainProxy를 특별한 Filter로 설명한다.

## 키워드 출처
- vault#36 교안 키워드 `security-filter-chain`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
