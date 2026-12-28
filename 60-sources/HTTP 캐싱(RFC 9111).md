---
type: source
created: 2026-12-28
area: ["construction", "operations"]
subject: ["ccs/information-systems", "ccs/networks"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc9111.html
creator: ["R. Fielding (Ed.)", "M. Nottingham (Ed.)", "J. Reschke (Ed.)"]
claim: "HTTP 캐시와 캐시 동작을 제어하거나 캐시할 수 있는 응답을 나타내는 헤더 필드를 정의한다."
checked: 2026-12-28
---
# HTTP 캐싱(RFC 9111)

> 한 줄 요약: HTTP 캐시와 캐시 동작을 제어하거나 캐시할 수 있는 응답을 나타내는 헤더 필드를 정의한다.

## 출처
- RFC 9111, Standards Track, June 2022 (RFC 7234 대체)
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc9111.html (2026-12-28)

## 핵심
1. 1. Introduction(https://www.rfc-editor.org/rfc/rfc9111.html#section-1): 응답 메시지를 저장해 두는 지역 저장소(캐시)가 이전 응답 메시지를 다시 써서 현재 요청을 채움으로써 성능을 크게 높이려는 HTTP의 동작이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[HTTP 캐싱]]
