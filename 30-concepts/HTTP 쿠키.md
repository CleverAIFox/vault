---
type: concept
created: 2026-12-28
area: ["construction", "security"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["쿠키", "cookie", "HTTP cookie"]
en_label: "cookie"
definition: "HTTP 서버가 Set-Cookie와 Cookie 헤더 필드로 HTTP 사용자 에이전트에 저장해 두는 상태로, 대체로 무상태인 HTTP 위에서 서버가 상태 있는 세션을 유지하게 한다."
scope_note: "원 서버는 HTTP 응답의 Set-Cookie 헤더로 상태를 보내고, 사용자 에이전트는 이후 요청의 Cookie 헤더로 돌려준다(3절). 같은 RFC는 쿠키에 보안과 개인정보 면에서 역사적 결함이 많다고 적는다."
broader_generic: ["[[데이터]]"]
related: ["[[HTTP]]", "[[HttpSession(Jakarta Servlet)]]"]
derives_from: ["[[HTTP 상태 관리 메커니즘(RFC 6265)]]"]
---
# HTTP 쿠키

> 한 줄 요약: 서버가 브라우저에 맡겨 두었다가 다음 요청 때 돌려받는 작은 상태 정보다.

## 정의
- HTTP 서버가 Set-Cookie와 Cookie 헤더 필드로 HTTP 사용자 에이전트에 저장해 두는 상태로, 대체로 무상태인 HTTP 위에서 서버가 상태 있는 세션을 유지하게 한다. [[HTTP 상태 관리 메커니즘(RFC 6265)]]의 「Abstract」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc6265.html).

## 헷갈리는 것·비교
- 원 서버는 HTTP 응답의 Set-Cookie 헤더로 상태를 보내고, 사용자 에이전트는 이후 요청의 Cookie 헤더로 돌려준다(3절). 같은 RFC는 쿠키에 보안과 개인정보 면에서 역사적 결함이 많다고 적는다.

## 관계
- 관련: [[HTTP]]. 자료: 초록이 쿠키를 무상태인 HTTP 위에서 상태 있는 세션을 유지하게 하는 것으로 설명한다.
- 관련: [[HttpSession(Jakarta Servlet)]]. 자료: 7.1.1절이 HTTP 쿠키를 통한 세션 추적이 가장 많이 쓰이는 방식이며 모든 서블릿 컨테이너가 지원해야 한다고 적는다.
- 상위(종류): [[데이터]]. 자료: MDN이 쿠키를 「a small piece of data a server sends to a user's web browser」라 적는다.

## 키워드 출처
- vault#36 교안 키워드 `http-cookie`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
