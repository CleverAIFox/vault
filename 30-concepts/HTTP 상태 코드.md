---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["상태 코드", "status code"]
en_label: HTTP status code
definition: "응답에 붙는 세 자리 정수로, 요청의 결과와 응답의 뜻을 나타낸다. 첫 자리로 다섯 갈래를 나눈다: 1xx 정보, 2xx 성공, 3xx 재전송(리다이렉션), 4xx 클라이언트 오류, 5xx 서버 오류."
broader_partitive: ["[[HTTP]]"]
related: ["[[ETag]]", "[[HTTP 메서드]]", "[[ResponseEntity]]", "[[요청 제한]]"]
derives_from: ["[[HTTP 의미론(RFC 9110)]]"]
---
# HTTP 상태 코드

> 한 줄 요약: 요청이 어떻게 처리됐는지 알리는 세 자리 숫자다.

## 정의
- 응답에 붙는 세 자리 정수로, 요청의 결과와 응답의 뜻을 나타낸다. 첫 자리로 다섯 갈래를 나눈다: 1xx 정보, 2xx 성공, 3xx 재전송(리다이렉션), 4xx 클라이언트 오류, 5xx 서버 오류. [[HTTP 의미론(RFC 9110)]]의 「15 Status Codes」 항목을 우리말로 옮겼다.

## 관계
- 상위(부분): [[HTTP]]. 정의 견줌: 상태 코드는 HTTP 응답의 한 부분으로만 있다
- 관련: [[ETag]]. 정의 견줌: 조건부 요청에서 ETag가 맞으면 서버가 304 같은 상태 코드로 답한다. RFC 9110 노트의 다른 절에서 견줬다
- 관련: [[HTTP 메서드]]. 정의 견줌: 요청은 메서드로 목적을 밝히고 응답은 상태 코드로 결과를 알린다
- 관련: [[ResponseEntity]]. 자료: 정의가 HttpEntity에 HttpStatusCode 상태 코드를 더한 것이라고 적는다.
- 관련: [[요청 제한]]. 자료: RFC 6585 4절이 429 상태 코드는 사용자가 주어진 시간에 너무 많은 요청을 보낸 것(「rate limiting」)을 나타낸다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `http-status-code`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
