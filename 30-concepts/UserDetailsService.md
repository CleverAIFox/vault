---
type: concept
created: 2026-12-28
area: ["security", "construction"]
subject: ["ccs/security-and-privacy", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["사용자 세부 정보 서비스"]
en_label: "UserDetailsService"
definition: "사용자 이름과 비밀번호로 인증할 때 DaoAuthenticationProvider가 사용자 이름, 비밀번호, 그 밖의 속성을 가져오는 데 쓰는 Spring Security의 구성 요소다."
scope_note: "Spring Security는 메모리, JDBC, 캐싱 구현을 제공하고, 사용자 정의 UserDetailsService를 빈으로 노출해 인증을 바꿀 수 있다. UserDetailsService가 돌려주는 것이 UserDetails이며, DaoAuthenticationProvider는 UserDetails를 검증한 뒤 그것을 주체로 담은 Authentication을 돌려준다(https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/user-details.html)."
broader_partitive: ["[[스프링 시큐리티]]"]
prerequisites: ["[[인증]]"]
derives_from: ["[[Spring Security 참조 문서(Spring)]]"]
---
# UserDetailsService

> 한 줄 요약: 로그인할 때 사용자 정보를 찾아 주는 Spring Security 인터페이스다.

## 정의
- 사용자 이름과 비밀번호로 인증할 때 DaoAuthenticationProvider가 사용자 이름, 비밀번호, 그 밖의 속성을 가져오는 데 쓰는 Spring Security의 구성 요소다. [[Spring Security 참조 문서(Spring)]]의 「UserDetailsService」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/user-details-service.html).

## 헷갈리는 것·비교
- Spring Security는 메모리, JDBC, 캐싱 구현을 제공하고, 사용자 정의 UserDetailsService를 빈으로 노출해 인증을 바꿀 수 있다. UserDetailsService가 돌려주는 것이 UserDetails이며, DaoAuthenticationProvider는 UserDetails를 검증한 뒤 그것을 주체로 담은 Authentication을 돌려준다(https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/user-details.html).
- UserDetails는 사용자 정보 자체이고, UserDetailsService는 그것을 가져오는 쪽이다.

## 관계
- 상위(부분): [[스프링 시큐리티]]. 정의 견줌: Spring Security 참조 문서가 UserDetailsService를 자기 인증 구조(DaoAuthenticationProvider)가 쓰는 구성 요소로 설명한다. 표본 검사에서 까닭을 고쳤다
- 먼저 알 것: [[인증]]. 자료: 정의가 '사용자 이름과 비밀번호로 인증하기 위해' 쓴다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `user-details-service`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
