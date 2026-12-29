---
type: source
created: 2026-12-29
area: [construction, security]
subject: [ccs/networks, ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/
creator: [S. Bingler, M. West, J. Wilander]
claim: RFC 6265를 대체할 IETF 초안은 쿠키 이름이 __Secure-로 시작하면 Secure 속성이, __Host-로 시작하면 Secure 속성과 Path=/와 Domain 없음이 있어야만 사용자 에이전트가 쿠키를 받게 하며, 2026-12-29에 아직 RFC가 아니다.
checked: 2026-12-29
---
# 쿠키 HTTP 상태 관리 메커니즘 개정 초안(draft-ietf-httpbis-rfc6265bis-22)

> 한 줄 요약: RFC 6265를 대체할 쿠키 표준의 IETF 작업반 초안으로, 쿠키 이름 접두어 `__Secure-`와 `__Host-`를 정한다. 아직 RFC가 아니다.

## 출처
- 원제: Cookies: HTTP State Management Mechanism, draft-ietf-httpbis-rfc6265bis-22
- 저자·기관: S. Bingler, M. West(Google LLC), J. Wilander(Apple, Inc) 편. IETF HTTP 작업반(httpbis).
- 판/날짜: 22판, 2025-12-01. 「Obsoletes: 6265 (if approved)」, 목표 등급 Standards Track. 문서에 적힌 만료일은 2026-06-04다.
- 상태: IETF Datatracker(https://datatracker.ietf.org/doc/draft-ietf-httpbis-rfc6265bis/doc.json, 2026-12-29 확인)에서 IESG 상태는 「RFC Ed Queue」, RFC 편집자 상태는 「In Progress」다. 아직 RFC 번호가 없는 초안(Internet-Draft)이다. rfc-editor.org 메타데이터에서 RFC 6265를 대체하거나 갱신한 RFC는 아직 없다(2026-12-29 확인).
- 읽은 곳: https://www.ietf.org/archive/id/draft-ietf-httpbis-rfc6265bis-22.txt 초록, 4.1.3절(Cookie Name Prefixes), 5.4절, 5.7절 12·13·20·21단계, 5.8.3절의 「secure」 연결 메모, 부록 A(Changes from RFC 6265)(2026-12-29 읽음)
- 종류: IETF 작업반 초안. 표준이 아니다. 초안은 IETF의 작업 문서라고 스스로 적는다(Status of This Memo). 더 좋은 자료: 현행 표준 RFC 6265([[HTTP 상태 관리 메커니즘(RFC 6265)]])에는 쿠키 이름 접두어가 없다(본문에 `__Host`·`__Secure`가 없음, 2026-12-29 확인). 접두어를 정한 더 높은 원자료는 찾지 못했다.

## 핵심
1. 초록: 이 문서는 HTTP Cookie와 Set-Cookie 헤더 필드를 정하고 RFC 6265를 대체한다.
2. 4.1.3 Cookie Name Prefixes: 서버는 어떤 쿠키가 특정 속성으로 설정되었는지 믿을 수 없다. 이 믿음을 하위 호환되게 주려고, 쿠키 이름의 처음 몇 글자에서 두 가지 요건 묶음을 읽어 낸다. 서버는 이 접두어를 쓰는 것이 좋다(SHOULD).
3. 4.1.3.1 `__Secure-`: 이름이 대소문자를 구별해 `__Secure-`로 시작하면 그 쿠키는 Secure 속성으로 설정된 것이다. Secure가 없으면 거절되고, Secure가 있어도 안전한 출처(예: https://site.example/)에서 설정할 때만 받는다.
4. 4.1.3.2 `__Host-`: 이름이 `__Host-`로 시작하면 그 쿠키는 Secure 속성, 값이 `/`인 Path 속성, Domain 속성 없음으로 설정된 것이다. Domain이 없어 쿠키가 한 호스트에 묶이고 하위 도메인으로 퍼지지 않는다. 포트는 여전히 구별하지 않는다. `Set-Cookie: __Host-SID=12345; Secure; Path=/`만 안전한 출처에서 받고, 예로 든 나머지 꼴은 늘 거절된다.
5. 5.4: 사용자 에이전트는 접두어를 대소문자를 가리지 않고 맞춰 보아야 한다(MUST). 서버가 쿠키 이름을 대소문자 없이 다루면 `__SECURE-SID` 같은 이름을 잘못 믿을 수 있어서다.
6. 5.7 저장 모델: 요청 URI가 「secure」 연결이 아닌데 Secure 플래그가 있으면 쿠키를 버린다(13단계). 이름이 `__Secure-`로 시작하는데 secure-only 플래그가 없으면 버리고(20단계), `__Host-`로 시작하면 정해진 조건을 모두 갖출 때만 받는다(21단계).
7. 「secure」 연결은 이 문서가 정하지 않는다. 사용자 에이전트는 대개 TLS를 쓰거나 호스트를 신뢰할 때 안전하다고 보며, 많은 사용자 에이전트가 `https`를 안전한 스킴으로, `localhost`를 신뢰하는 호스트로 본다고 적는다(5.8.3절의 메모).
8. RFC 6265와 달라진 점에 「안전하지 않은 출처가 Secure 플래그 쿠키를 설정하거나 덮어쓰는 것을 막음」, 「쿠키 접두어 도입」, 「potentially trustworthy 출처를 secure로 봄」이 있다(부록 A).

## 어디에 쓸까
- aind#78: 세션 쿠키 이름에 `__Host-`를 쓸지, http://localhost 개발에서 어떻게 할지. Safari의 실제 동작은 [[localhost Secure 쿠키 설정 불가 버그 232088(WebKit)]]을 본다.
- [[쿠키 이름 접두어]], [[HTTP 쿠키]]
