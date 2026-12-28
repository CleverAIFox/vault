---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["상태 코드", "status code"]
en_label: HTTP status code
definition: "응답에 붙는 세 자리 정수로, 요청의 결과와 응답의 뜻을 나타낸다. 첫 자리로 다섯 갈래를 나눈다: 1xx 정보, 2xx 성공, 3xx 재전송(리다이렉션), 4xx 클라이언트 오류, 5xx 서버 오류."
broader_generic: ["[[HTTP]]"]
related: ["[[HTTP 메서드]]"]
derives_from: ["[[HTTP 의미론(RFC 9110)]]"]
---
# HTTP 상태 코드

> 한 줄 요약: 요청이 어떻게 처리됐는지 알리는 세 자리 숫자다.

## 정의
- 응답에 붙는 세 자리 정수로, 요청의 결과와 응답의 뜻을 나타낸다. 첫 자리로 다섯 갈래를 나눈다: 1xx 정보, 2xx 성공, 3xx 재전송(리다이렉션), 4xx 클라이언트 오류, 5xx 서버 오류. [[HTTP 의미론(RFC 9110)]]의 「15 Status Codes」 항목을 우리말로 옮겼다.

## 관련
- [[HTTP]]
- [[HTTP 메서드]]

## 키워드 출처
- vault#36 교안 키워드 `http-status-code`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
