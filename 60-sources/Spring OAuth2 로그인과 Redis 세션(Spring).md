---
type: source
created: 2026-12-26
area: [security, construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.spring.io/spring-security/reference/servlet/oauth2/login/core.html
creator: [Spring]
claim: Spring Boot는 client-id와 client-secret만으로 Google 등 잘 알려진 공급자의 OAuth 2.0 로그인을 자동 구성하고 기본 리다이렉트 URI는 {baseUrl}/login/oauth2/code/{registrationId}이다. Spring Session Redis는 기본으로 색인 없는 RedisSessionRepository를 쓰며, 세션 이벤트나 사용자별 세션 찾기에는 RedisIndexedSessionRepository가 필요하다.
checked: 2026-12-26
---
# Spring OAuth2 로그인과 Redis 세션(Spring)

> 한 줄 요약: Spring Security의 OAuth 2.0 Login 핵심 설정과, Spring Session의 Redis 설정 문서 두 쪽이다.

## 출처
- 저자·기관: Spring 프로젝트 공식 참조 문서
- 판: 문서 판 선택기 기준 Spring Security 7.2.1, Spring Session 4.2.0(2026-12-26 기준 기본으로 열리는 판)
- 읽은 곳(2026-12-26):
  - Spring Security, OAuth 2.0 Login > Core Configuration: https://docs.spring.io/spring-security/reference/servlet/oauth2/login/core.html — Spring Boot Sample부터 Overriding Spring Boot Auto-configuration의 ClientRegistrationRepository 예시까지. SecurityFilterChain 예시와 "Java Configuration without Spring Boot"는 읽지 않았다.
  - Spring Session, Redis Configurations: https://docs.spring.io/spring-session/reference/configuration/redis.html — 본문 전체

## 핵심
1. 기본 리다이렉트 URI 템플릿은 `{baseUrl}/login/oauth2/code/{registrationId}`이고, `registrationId`는 `ClientRegistration`의 고유 식별자다(Setting the Redirect URI).
2. `CommonOAuth2Provider`가 Google, GitHub, Facebook, X, Okta의 기본값(authorization-uri, token-uri, user-info-uri 등)을 미리 갖고 있어, registrationId가 이름과 맞으면 `client-id`, `client-secret`만 적으면 된다. 다른 registrationId를 쓰면 `provider: google`로 기본값을 끌어온다(CommonOAuth2Provider).
3. Spring Boot에서 Redis 세션 저장소의 기본은 `RedisSessionRepository`(색인 없음)다. 세션 생성·삭제·만료 이벤트를 듣거나 사용자의 모든 세션을 찾으려면 `RedisIndexedSessionRepository`(`repository-type=indexed`)를 써야 한다(Choosing Between ..., Listening to Session Events, Finding All Sessions).

## OAuth 2.0 Login 세부
- 속성 접두사: `spring.security.oauth2.client.registration.[registrationId]`와 `spring.security.oauth2.client.provider.[providerId]`. `issuer-uri`를 주면 OpenID Connect 공급자 설정이나 인가 서버 메타데이터 엔드포인트로 처음 구성할 수 있다.
- 자동 구성 클래스 `OAuth2ClientAutoConfiguration`은 `ClientRegistrationRepository`와 `oauth2Login()`을 켠 `SecurityFilterChain` 빈을 등록한다. 직접 빈을 등록해 바꿀 수 있다.
- 구글 예시 `ClientRegistration`은 사용자 이름 속성으로 `IdTokenClaimNames.SUB`를, 클라이언트 인증으로 `CLIENT_SECRET_BASIC`을 쓴다.
- 프록시 뒤에서 돌면 Proxy Server Configuration을 확인하라고 한다.

## Redis 세션 세부
- 기본 직렬화는 Java 직렬화다. 같은 Redis를 쓰는 앱들이 같은 클래스의 다른 판을 가지면 문제가 될 수 있어, `springSessionDefaultRedisSerializer` 이름의 `RedisSerializer` 빈으로 JSON 직렬화를 쓸 수 있다.
- 기본 이름공간은 `spring:session`이고 `spring.session.data.redis.namespace`로 바꾼다.
- Redis Cluster에서 `RedisIndexedSessionRepository`는 무작위 노드 하나의 이벤트만 구독하므로, 다른 노드에서 일어난 이벤트의 세션 색인이 정리되지 않을 수 있다.
- Redis는 접근하지 않은 키의 만료 이벤트 시점을 보장하지 않으므로, 예상 만료 시각을 분 단위로 따로 저장하고 백그라운드 작업이 그 키에 접근해 만료를 일으킨다(Customizing the Session Expiration Store).
- 세션 맵에 `creationTime` 같은 필수 키가 없으면 기본 매퍼가 예외를 던진다. 저장 중에 만료로 키가 지워질 때 생길 수 있다.

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0012(인증 스타터). 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
