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
checked: 2026-12-29
---
# Spring Security 참조 문서(Spring)

> 한 줄 요약: Spring Security가 인증, 인가, 흔한 공격 방어를 제공하는 구조와 구성 요소(FilterChainProxy, SecurityFilterChain, UserDetailsService 등)를 설명한다.

## 출처
- Spring Security 참조 문서, 7.2.1(Stable) 판
- 읽은 곳: index.html, servlet/architecture.html, servlet/authentication/passwords/user-details-service.html, user-details.html (2026-12-28)
- 2026-12-29에 features/authentication/password-storage.html(Password Storage 장 전체)과 API 문서의 PasswordEncoder, UserDetailsPasswordService, DaoAuthenticationProvider 쪽을 읽었다(같은 7.2.1 판).
  - https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html
  - https://docs.spring.io/spring-security/reference/api/java/org/springframework/security/crypto/password/PasswordEncoder.html
  - https://docs.spring.io/spring-security/reference/api/java/org/springframework/security/core/userdetails/UserDetailsPasswordService.html

## 핵심
1. Spring Security (overview)(https://docs.spring.io/spring-security/reference/index.html): 인증, 인가, 흔한 공격에 대한 보호를 제공하는 프레임워크다.
2. Servlet Architecture: SecurityFilterChain(https://docs.spring.io/spring-security/reference/servlet/architecture.html#servlet-securityfilterchain): FilterChainProxy가 현재 요청에 어떤 Spring Security Filter 인스턴스를 불러야 할지 정하는 데 쓰는 Spring Security의 구성 요소다.
3. UserDetailsService(https://docs.spring.io/spring-security/reference/servlet/authentication/passwords/user-details-service.html): 사용자 이름과 비밀번호로 인증할 때 DaoAuthenticationProvider가 사용자 이름, 비밀번호, 그 밖의 속성을 가져오는 데 쓰는 Spring Security의 구성 요소다.

## 비밀번호 저장(Password Storage)
- PasswordEncoder는 비밀번호를 안전하게 저장하려고 한 방향으로만 바꾸는 인터페이스다. 데이터베이스 접속 자격 증명처럼 되돌려야 하는 값에는 맞지 않는다(Password Storage 머리).
- 적응형 단방향 함수(bcrypt, PBKDF2, scrypt, argon2)를 쓰고, 작업 인자는 그 시스템에서 비밀번호 하나를 검증하는 데 약 1초 걸리게 맞추라고 권한다. 요청마다 비밀번호를 검증하면 느려지므로 긴 자격 증명을 세션이나 OAuth 토큰 같은 짧은 자격 증명으로 바꿔 쓰라고 한다(Password Storage History).
- 사용자 이름이 없을 때 matches를 건너뛰면 응답 시간 차이로 사용자 이름을 알아낼 수 있다(username enumeration). DaoAuthenticationProvider는 사용자가 없어도 미리 인코딩한 가짜 비밀번호로 matches를 부른다(Preventing Timing Attacks).
- 5.0 전에는 기본 PasswordEncoder가 평문을 쓰는 NoOpPasswordEncoder였다. 옛 인코딩을 쉽게 옮기지 못하는 앱이 많고, 모범 사례는 또 바뀌며, 프레임워크가 호환성을 자주 깰 수 없어서 DelegatingPasswordEncoder를 두었다. 이것은 현재 권장 방식으로 인코딩하고, 새 형식과 옛 형식의 비밀번호를 함께 검증하며, 나중에 인코딩을 올릴 수 있게 한다(DelegatingPasswordEncoder).
- 저장 형식은 `{id}encodedPassword`다. id는 어떤 PasswordEncoder를 쓸지 가리키는 접두어이고(예: `{bcrypt}$2a$10$...`), 검증은 이 id에 대응하는 인코더에 맡긴다. 새 비밀번호는 생성자에 준 idForEncode의 인코더로 인코딩한다. 대응하지 않는 id(없는 id 포함)를 검증하면 기본으로 IllegalArgumentException이 나고, setDefaultPasswordEncoderForMatches로 바꿀 수 있다(Password Storage Format, Password Encoding, Password Matching).
- 접두어가 저장 방식을 드러내도 괜찮다. 저장의 안전이 알고리즘을 숨기는 데 기대지 않고, 대부분 형식은 접두어 없이도 알 수 있다(예: bcrypt는 흔히 `$2a$`로 시작)(Password Storage Format).
- 비밀번호 해시는 평문을 되찾을 수 없어 옮기기 어렵다. 그래서 id로 어떤 인코딩이든 검증하되 인코딩은 가장 새 방식으로 한다(Password Matching).
- 보안이 약해 폐기 표시된 인코더들도 옛 시스템 이전이 어려워 없앨 계획이 없다(Other PasswordEncoders).
- PasswordEncoder.upgradeEncoding(encodedPassword)는 인코딩된 비밀번호를 더 나은 보안을 위해 다시 인코딩해야 하면 true를 돌려주고, 기본 구현은 늘 false다(API 문서). UserDetailsPasswordService는 UserDetails의 비밀번호를 바꾸는 API이고 updatePassword는 저장소(데이터베이스, LDAP 등)의 비밀번호를 바꾼다(API 문서). 로그인 성공 뒤 이 둘이 언제 불리는지는 이번에 읽은 쪽에 적혀 있지 않다(확인 필요).
- 로그인 때 옛 해시를 새 방식으로 다시 해시하는 일반 절차의 근거는 [[비밀번호 저장 치트 시트(OWASP)]]다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[스프링 시큐리티]], [[SecurityFilterChain]], [[UserDetailsService]]
- CleverAIFox/aind#188 회원 체계: 옛 가입 세대의 비밀번호 해시와 새 해시를 함께 검증하는 제품 구현.
