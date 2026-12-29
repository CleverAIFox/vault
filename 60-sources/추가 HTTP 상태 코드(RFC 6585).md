---
type: source
created: 2026-12-29
area: [construction, security]
subject: [ccs/networks, ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc6585#section-4
creator: [M. Nottingham, R. Fielding]
claim: 429 Too Many Requests는 사용자가 정해진 시간 안에 요청을 너무 많이 보냈다는 뜻이고, 응답에 다시 요청하기까지 기다릴 시간을 Retry-After로 줄 수 있으며, 이 응답은 캐시에 저장하면 안 된다.
checked: 2026-12-29
---
# 추가 HTTP 상태 코드(RFC 6585)

> 한 줄 요약: 요청이 너무 많을 때 쓰는 429 상태 코드를 정한 IETF 표준이다.

## 출처
- 저자·기관: M. Nottingham, R. Fielding. IETF.
- 판/날짜: RFC 6585, Standards Track(Proposed Standard), 2012-04. RFC 2616을 갱신한다. rfc-editor.org의 메타데이터(https://www.rfc-editor.org/rfc/rfc6585.json)에 이 문서를 대체하거나 갱신한 RFC가 없다(2026-12-29 확인).
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc6585.txt 4절 「429 Too Many Requests」(2026-12-29 읽음)
- 종류: 표준(IETF RFC). 더 좋은 자료: 원자료다. RFC 9110을 함께 보았다. RFC 9110은 Retry-After 헤더 필드를 10.2.3절에서 정하지만 429 상태 코드는 정하지 않고, 용량 한계에 관한 상태 코드는 RFC 6585가 확장으로 정했다고 적는다(RFC 9110 17.5절 「Attacks via Protocol Element Length」, [[HTTP 의미론(RFC 9110)]]).

## 핵심
1. 429 상태 코드는 사용자가 정해진 시간 안에 요청을 너무 많이 보냈다는 것("rate limiting")을 나타낸다(4절).
2. 응답 표현은 그 상황을 설명하는 내용을 담아야 하고(SHOULD), 새 요청을 하기까지 얼마나 기다릴지 알려 주는 Retry-After 헤더를 넣을 수 있다(MAY)(4절).
3. 이 명세는 원 서버가 사용자를 어떻게 식별하는지, 요청을 어떻게 세는지 정하지 않는다. 자원마다, 서버 전체로, 여러 서버에 걸쳐 셀 수 있고, 사용자는 인증 자격 증명이나 상태 있는 쿠키로 식별할 수 있다고 예를 든다(4절).
4. 429 응답은 캐시에 저장하면 안 된다(MUST NOT)(4절).
5. 4절의 예는 `Retry-After: 3600`과 「로그인한 사용자마다 한 시간에 50번」이라는 안내 문구를 보여 준다. 예일 뿐 권장 값은 아니다(4절).

## 어디에 쓸까
- aind#78·aind#188: 접속 주소 시도 제한에 걸렸을 때의 응답(429와 Retry-After). 횟수(1시간 100번)의 근거는 이 문서에 없다.
- [[요청 제한]], [[HTTP 상태 코드]]
