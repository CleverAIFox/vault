---
type: source
created: 2026-12-29
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
creator: [OWASP Cheat Sheet Series]
claim: 웹 애플리케이션은 인증처럼 권한 수준이 바뀔 때마다 세션 ID를 새로 만들어야 세션 고정 공격을 막을 수 있고, 자기가 만든 적 없는 세션 ID는 받지 말아야 한다.
checked: 2026-12-29
---
# 세션 관리 치트 시트(OWASP)

> 한 줄 요약: 웹 세션 ID를 만들고, 쿠키로 주고받고, 바꾸고, 끝내는 법을 다룬 OWASP의 요약 지침이다.

## 출처
- 원제: Session Management Cheat Sheet
- 저자·기관: OWASP Cheat Sheet Series(CC BY-SA 4.0)
- 판/날짜: 쪽에 판과 날짜가 없다(확인 필요).
- 읽은 곳: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html 「Introduction」, 「Used vs. Accepted Session ID Exchange Mechanisms」, 「Transport Layer Security」, 「Cookies」(Secure, HttpOnly, SameSite, Cookie Name Prefixes, Domain and Path), 「Session ID Life Cycle」(Permissive and Strict Session Management, Renew the Session ID After Any Privilege Level Change)(2026-12-29 읽음)
- 종류: 공식 문서(보안 분야에서 널리 인용하는 OWASP 지침). 더 좋은 자료: 쿠키 접두어의 원자료는 이 문서가 인용하는 RFC 6265bis 4.1.3절이라 [[쿠키 HTTP 상태 관리 메커니즘 개정 초안(draft-ietf-httpbis-rfc6265bis-22)]]에 따로 적었다. 세션 고정은 OWASP 커뮤니티 쪽 https://owasp.org/www-community/attacks/Session_fixation (https://community.owasp.org/attacks/Session_fixation 으로 넘어감)도 읽었다. 그쪽은 위키식 공동 저작이라 이 치트 시트를 정의의 근거로 쓴다.

## 핵심
1. 웹 세션은 같은 사용자에 묶인 HTTP 요청·응답 거래의 이어짐이다. 세션 ID는 인증된 뒤 잠시 그 앱이 쓰는 가장 강한 인증 수단과 같은 값을 가진다(Introduction).
2. 세션 ID가 드러나거나, 잡히거나, 예측되거나, 무차별 대입되거나, 고정되면 공격자가 피해자로 완전히 행세하는 세션 하이재킹이 된다(Introduction).
3. 세션 관리는 허용형(permissive)과 엄격형(strict)이 있다. 허용형은 사용자가 정한 세션 ID 값을 처음부터 유효하다고 받아 새 세션을 만들고, 엄격형은 앱이 전에 만든 세션 ID만 받는다. 앱은 자기가 만든 적 없는 세션 ID를 받지 말고, 받으면 새 ID를 주고 수상한 활동으로 경보를 내야 한다(Permissive and Strict Session Management).
4. 세션 ID는 세션 안에서 권한 수준이 바뀔 때마다 새로 만들어야 한다. 가장 흔한 경우는 인증 과정이고, 비밀번호 변경, 권한 변경, 일반 사용자에서 관리자로 바뀌는 경우도 든다(Renew the Session ID After Any Privilege Level Change).
5. 세션 ID를 새로 만드는 것은 세션 고정 공격을 막으려면 반드시 해야 한다. 세션 고정 공격은 공격자가 피해자의 세션 ID를 알아내는 대신 피해자의 웹 브라우저에 세션 ID를 정해 두는 공격이며, HTTP를 쓰든 HTTPS를 쓰든 상관없다(같은 절).
6. 세션 ID는 쿠키로 주고받고, URL 매개변수처럼 다른 방법으로 온 세션 ID는 받지 않는 것이 세션 고정을 막는 방어 전략이다(Used vs. Accepted Session ID Exchange Mechanisms).
7. TLS는 세션 ID 예측, 무차별 대입, 클라이언트 쪽 변조, 고정을 막지 못한다(Transport Layer Security).
8. Secure 속성은 쿠키를 암호화된 HTTPS 연결로만 보내게 한다. HttpOnly는 스크립트가 `document.cookie`로 쿠키를 읽지 못하게 한다. 세션 쿠키는 SameSite를 Strict(권장)나 Lax로 명시해야 한다(Cookies).
9. 쿠키 이름 접두어로 쿠키를 브라우저 수준의 보안 성질에 묶는다. `__Host-`는 Secure가 있고 Domain이 없고 Path=/여야 하며 세션 ID에 권한다. `__Secure-`는 Secure가 있어야 하며 하위 도메인과 나눠 써야 할 때만 쓴다(Cookie Name Prefixes, RFC 6265bis 4.1.3 인용).

## 어디에 쓸까
- aind#78·aind#188: 로그인과 비밀번호 변경 때 세션 ID를 새로 만드는 근거, 세션 쿠키 이름에 `__Host-`를 쓰는 근거.
- [[세션 고정]], [[쿠키 이름 접두어]], [[HTTP 쿠키]]
