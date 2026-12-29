---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc9110.html
creator: ["R. Fielding", "M. Nottingham", "J. Reschke"]
claim: RFC 9110은 HTTP를 무상태 응용 계층 프로토콜로 정의하고, 요청 메서드, 세 자리 상태 코드와 다섯 갈래(1xx~5xx), 엔터티 태그(ETag) 같은 HTTP의 공통 의미를 정한다.
checked: 2026-12-29
---
# HTTP 의미론(RFC 9110)

> 한 줄 요약: HTTP의 판에 상관없는 공통 의미(메서드, 상태 코드, 헤더 필드)를 정한 IETF 표준.

## 출처
- R. Fielding, M. Nottingham, J. Reschke 편. 「HTTP Semantics」. RFC 9110, STD 97, 2022-06. 한 절만 다룬 자료 노트 [[HTTP Last-Modified(RFC 9110)]]가 따로 있다.
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc9110.html 초록, 8.8.3절, 9.1절, 9.2절, 15절(2026-12-28, 보조 에이전트가 읽고 보고)
- 덧붙여 읽은 곳: https://www.rfc-editor.org/rfc/rfc9110.txt 10.2.3절 「Retry-After」, 17.5절 「Attacks via Protocol Element Length」(2026-12-29 읽음)

## 핵심
1. Abstract: 분산·협업 하이퍼텍스트 정보 시스템을 위한 무상태 응용 계층 프로토콜.
2. 9.1 Overview: 요청의 뜻을 정하는 주된 표시. 클라이언트가 요청한 목적과 성공했을 때 기대하는 결과를 나타낸다. 정의된 뜻이 사실상 읽기 전용이면 안전한 메서드, 같은 요청을 여러 번 보낸 효과가 한 번 보낸 것과 같으면 멱등 메서드다.
3. 15 Status Codes: 응답에 붙는 세 자리 정수로, 요청의 결과와 응답의 뜻을 나타낸다. 첫 자리로 다섯 갈래를 나눈다: 1xx 정보, 2xx 성공, 3xx 재전송(리다이렉션), 4xx 클라이언트 오류, 5xx 서버 오류.
4. 8.8.3 ETag: 응답의 ETag 헤더 필드가 주는, 선택된 표현의 현재 엔터티 태그. 엔터티 태그는 시간에 따른 상태 변화나 내용 협상으로 생긴 같은 자원의 여러 표현을 구별하는 불투명한 검증자다.
5. 12. Content Negotiation(https://www.rfc-editor.org/rfc/rfc9110.html#section-12): 원 서버가 같은 정보를 형식, 언어, 인코딩이 다른 여러 표현으로 낼 수 있을 때, 사용자나 사용자 에이전트의 능력·특성·선호에 맞춰 전달할 표현을 고르게 하는 HTTP의 메커니즘이다.
6. 10.2.3 Retry-After(https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3): 서버가 사용자 에이전트에게 다음 요청까지 얼마나 기다려야 하는지 알리는 헤더 필드다. 값은 HTTP 날짜나 기다릴 초 수(음이 아닌 십진 정수)다. 503과 함께 보내면 서비스를 쓸 수 없을 것으로 예상되는 기간을, 3xx와 함께 보내면 재전송된 요청을 보내기 전 최소 대기 시간을 뜻한다. 이 절은 429를 들지 않는다. 429와 Retry-After의 쓰임은 [[추가 HTTP 상태 코드(RFC 6585)]] 4절이 정하고, RFC 9110 17.5절은 용량 한계에 관한 상태 코드를 RFC 6585가 확장으로 정했다고 적는다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[HTTP]], [[HTTP 메서드]], [[HTTP 상태 코드]], [[ETag]]
- vault#36 2차에서 정의 근거로 더 쓴 개념 노트: [[콘텐츠 협상]]
- aind#78·aind#188: 시도 제한에 걸린 응답의 Retry-After 값 형식(초 수 또는 HTTP 날짜).
