---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["요청 메서드", "request method"]
en_label: HTTP request method
definition: 요청의 뜻을 정하는 주된 표시. 클라이언트가 요청한 목적과 성공했을 때 기대하는 결과를 나타낸다. 정의된 뜻이 사실상 읽기 전용이면 안전한 메서드, 같은 요청을 여러 번 보낸 효과가 한 번 보낸 것과 같으면 멱등 메서드다.
broader_generic: ["[[HTTP]]"]
related: ["[[HTTP 상태 코드]]"]
derives_from: ["[[HTTP 의미론(RFC 9110)]]"]
---
# HTTP 메서드

> 한 줄 요약: 요청이 무엇을 하려는지 나타내는 GET·POST 같은 표시다.

## 정의
- 요청의 뜻을 정하는 주된 표시. 클라이언트가 요청한 목적과 성공했을 때 기대하는 결과를 나타낸다. 정의된 뜻이 사실상 읽기 전용이면 안전한 메서드, 같은 요청을 여러 번 보낸 효과가 한 번 보낸 것과 같으면 멱등 메서드다. [[HTTP 의미론(RFC 9110)]]의 「9.1 Overview」 항목을 우리말로 옮겼다.

## 관련
- [[HTTP]]
- [[HTTP 상태 코드]]

## 키워드 출처
- vault#36 교안 키워드 `http-method`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
