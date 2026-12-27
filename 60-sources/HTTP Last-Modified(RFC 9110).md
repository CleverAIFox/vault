---
type: source
created: 2026-12-26
area: [operations]
subject: [ccs/networks, ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc9110#section-8.8.2
creator: ["R. Fielding", "M. Nottingham", "J. Reschke"]
claim: HTTP 원서버는 마지막 수정 시각을 합리적이고 일관되게 정할 수 있는 표현에 Last-Modified를 보내야 하며(SHOULD), 그 값은 응답의 Date보다 늦어서는 안 되고(MUST NOT), 클라이언트는 이 값으로 If-Modified-Since 조건 요청을 보내 바뀌지 않은 표현의 전송을 피할 수 있다.
checked: 2026-12-26
---
# HTTP Last-Modified(RFC 9110)

> 한 줄 요약: `Last-Modified`는 서버가 믿는 마지막 수정 시각이다. 보내는 것은 권고(SHOULD)일 뿐이라 없을 수 있고, 있으면 조건 요청으로 바뀐 것만 다시 받을 수 있다.

## 출처
- 저자·기관: R. Fielding(Adobe), M. Nottingham(Fastly), J. Reschke(greenbytes) 편. IETF.
- 원제: *HTTP Semantics*. RFC 9110, STD 97, Standards Track, 2022년 6월. RFC 7231, 7232 등을 대체한다.
- 읽은 곳: RFC Editor의 공식 텍스트판(https://www.rfc-editor.org/rfc/rfc9110.txt), 2026-12-26. 읽은 범위는 첫 쪽(머리말·초록), 8.8.2절(Last-Modified) 전체, 13.1.3절(If-Modified-Since) 앞부분이다. 13.2절(평가 순서)과 캐싱 RFC 9111은 읽지 않았다.

## 핵심
1. 정의(8.8.2절): "The "Last-Modified" header field in a response provides a timestamp indicating the date and time at which the origin server believes the selected representation was last modified, as determined at the conclusion of handling the request." 문법은 `Last-Modified = HTTP-date`.
2. 보낼 의무(8.8.2.1절): "An origin server SHOULD send Last-Modified for any selected representation for which a last modification date can be reasonably and consistently determined, since its use in conditional requests and evaluating cache freshness ([CACHING]) can substantially reduce unnecessary transfers and significantly improve service availability and scalability." 곧 MUST가 아니어서 없는 응답도 규격에 맞다.
3. 미래 시각 금지(8.8.2.1절): "An origin server with a clock ... MUST NOT generate a Last-Modified date that is later than the server's time of message origination (Date ...)." 미래 시각이 나오면 메시지 생성 시각으로 바꿔야 한다(MUST). 시계가 없는 서버는 다른 시스템이 정해 준 값이 아니면 보내지 않는다(MUST NOT).
4. 값을 정하는 법(8.8.2.1절): 표현은 보통 여러 부분의 합이고, 마지막 수정 시각은 대개 그중 가장 최근에 바뀐 부분의 시각이다. 어떻게 정하는지는 "an implementation detail beyond the scope of this specification"이다. 값은 Date를 만드는 시각에 되도록 가깝게 얻어야 한다(SHOULD).
5. 비교(8.8.2.2절): 검증자로 쓰는 Last-Modified는 강하다고 추론할 수 있는 경우(예: 캐시 항목의 Date가 Last-Modified보다 1초 이상 뒤)가 아니면 "implicitly weak"하다. 1초 안에 두 번 바뀌면 구별할 수 없기 때문이다.

## 절별 요약
### If-Modified-Since(13.1.3절)
- GET·HEAD를 "선택된 표현의 수정 시각이 주어진 값보다 최근일 때"로 조건화하고, 바뀌지 않았으면 전송을 피한다.
- 쓰임은 둘이다: 엔터티 태그가 없는 캐시 표현을 효율적으로 갱신하기, 그리고 "to limit the scope of a web traversal to resources that have recently changed".
- 받는 쪽은 수정 시각이 없는 자원, 잘못된 HTTP-date, GET·HEAD가 아닌 요청, If-None-Match가 함께 온 요청에서 이 필드를 무시해야 한다(MUST).
- 캐시는 보통 캐시된 응답의 Last-Modified 값을 그대로 If-Modified-Since에 넣는다. 서버가 정확히 같은 시각만 맞다고 보면, 최근 기간으로 수집 범위를 줄이려는 클라이언트를 돕지 못한다.

## 내 생각
- 원본을 주기적으로 다시 가져올 때 Last-Modified와 If-Modified-Since를 쓰면 바뀌지 않은 원본은 싸게 확인할 수 있다. 다만 서버가 보내지 않을 수 있고(SHOULD), 값을 어떻게 정하는지는 구현 마음이라, 이 값만으로 원문 내용이 바뀌었는지 판단하면 안 된다(추정).

## 어디에 쓸까
- [[수집 주기]]
- 이미 기대는 곳: aind 템플릿 `check_sources.py`(출처 낡음 검사)와 [[지식의 낡음]]. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
