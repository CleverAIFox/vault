---
type: source
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc6749.html
creator: ["D. Hardt (Ed.)"]
claim: "제3자 응용이 HTTP 서비스에 제한된 접근을 얻게 하는 OAuth 2.0 인가 프레임워크와 액세스 토큰, 리프레시 토큰을 정의한다."
checked: 2026-12-28
---
# OAuth 2.0 인가 프레임워크(RFC 6749)

> 한 줄 요약: 제3자 응용이 HTTP 서비스에 제한된 접근을 얻게 하는 OAuth 2.0 인가 프레임워크와 액세스 토큰, 리프레시 토큰을 정의한다.

## 출처
- RFC 6749, Standards Track, October 2012 (RFC 5849 대체)
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc6749.html (2026-12-28)

## 핵심
1. 1.5. Refresh Token(https://www.rfc-editor.org/rfc/rfc6749.html#section-1.5): 액세스 토큰을 얻는 데 쓰는 자격 증명으로, 인가 서버가 클라이언트에 발급하며 현재 액세스 토큰이 무효가 되거나 만료됐을 때 새 액세스 토큰을, 또는 범위가 같거나 좁은 추가 액세스 토큰을 얻는 데 쓴다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[리프레시 토큰]]
