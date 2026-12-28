---
type: source
created: 2026-12-28
area: ["construction", "security"]
subject: ["ccs/security-and-privacy", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.spring.io/spring-security/reference/
creator: ["Spring Security 프로젝트"]
claim: "Spring Security가 인증, 인가, 흔한 공격 방어를 제공하는 구조와 구성 요소(FilterChainProxy, SecurityFilterChain, UserDetailsService 등)를 설명한다."
checked: 2026-12-28
---
# Spring Security 참조 문서(Spring)

> 한 줄 요약: Spring Security가 인증, 인가, 흔한 공격 방어를 제공하는 구조와 구성 요소(FilterChainProxy, SecurityFilterChain, UserDetailsService 등)를 설명한다.

## 출처
- Spring Security 참조 문서, 7.2.1(Stable) 판
- 읽은 곳: index.html, servlet/architecture.html, servlet/authentication/passwords/user-details-service.html, user-details.html (2026-12-28)

## 핵심
1. Spring Security (overview)(https://docs.spring.io/spring-security/reference/index.html): 인증, 인가, 흔한 공격에 대한 보호를 제공하는 프레임워크다.
2. Servlet Architecture: SecurityFilterChain(https://docs.spring.io/spring-security/reference/servlet/architecture.html#servlet-securityfilterchain): FilterChainProxy가 현재 요청에 어떤 Spring Security Filter 인스턴스를 불러야 할지 정하는 데 쓰는 Spring Security의 구성 요소다.
3. UserDetailsService(https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/user-details-service.html): 사용자 이름과 비밀번호로 인증할 때 DaoAuthenticationProvider가 사용자 이름, 비밀번호, 그 밖의 속성을 가져오는 데 쓰는 Spring Security의 구성 요소다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[스프링 시큐리티]], [[SecurityFilterChain]], [[UserDetailsService]]
