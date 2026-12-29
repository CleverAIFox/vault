---
type: source
created: 2026-12-28
area: ["construction", "security"]
subject: ["ccs/information-systems", "ccs/networks"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc6265.html
creator: ["A. Barth"]
claim: "HTTP 서버가 사용자 에이전트에 상태(쿠키)를 저장하게 하는 Cookie와 Set-Cookie 헤더 필드를 정의한다."
checked: 2026-12-29
---
# HTTP 상태 관리 메커니즘(RFC 6265)

> 한 줄 요약: HTTP 서버가 사용자 에이전트에 상태(쿠키)를 저장하게 하는 Cookie와 Set-Cookie 헤더 필드를 정의한다.

## 출처
- RFC 6265, Standards Track, April 2011 (RFC 2965 대체)
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc6265.html (2026-12-28)
- 현행 여부: rfc-editor.org 메타데이터(https://www.rfc-editor.org/rfc/rfc6265.json)에서 이 RFC를 대체하거나 갱신한 RFC는 없다(2026-12-29 확인). 대체할 초안 draft-ietf-httpbis-rfc6265bis는 22판(2025-12-01)이 IESG 상태 「RFC Ed Queue」에 있고 아직 RFC가 아니다([[쿠키 HTTP 상태 관리 메커니즘 개정 초안(draft-ietf-httpbis-rfc6265bis-22)]]).

## 핵심
1. Abstract(https://www.rfc-editor.org/rfc/rfc6265.html): HTTP 서버가 Set-Cookie와 Cookie 헤더 필드로 HTTP 사용자 에이전트에 저장해 두는 상태로, 대체로 무상태인 HTTP 위에서 서버가 상태 있는 세션을 유지하게 한다.
2. 쿠키 이름 접두어(`__Host-`, `__Secure-`)는 이 RFC에 없다(https://www.rfc-editor.org/rfc/rfc6265.txt 본문 검색, 2026-12-29). 접두어는 개정 초안 4.1.3절이 정한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[HTTP 쿠키]]
- aind#78: 쿠키 이름 접두어는 이 RFC가 아니라 개정 초안을 근거로 적는다.
