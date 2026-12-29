---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/information-systems"]
tags: []
alt_labels: ["Asynchronous Server Gateway Interface"]
en_label: "Asynchronous Server Gateway Interface"
definition: "HTTP, HTTP/2, HTTP/3, WebSocket 같은 여러 프로토콜 방식을 다룰 수 있게 하려는, 네트워크 프로토콜 서버(특히 웹 서버)와 Python 응용 사이의 표준 인터페이스다."
scope_note: "기본 명세는 서버와 응용이 주고받는 API를 정하고, 프로토콜마다 하위 명세가 메시지 부호화를 정한다."
broader_instantial: ["[[인터페이스]]"]
related: ["[[WSGI]]"]
derives_from: ["[[ASGI 명세(ASGI)]]"]
---
# ASGI

> 한 줄 요약: 비동기 Python 응용과 서버를 잇는, WSGI를 잇는 규약이다.

## 정의
- HTTP, HTTP/2, HTTP/3, WebSocket 같은 여러 프로토콜 방식을 다룰 수 있게 하려는, 네트워크 프로토콜 서버(특히 웹 서버)와 Python 응용 사이의 표준 인터페이스다. [[ASGI 명세(ASGI)]]의 「Abstract」 항목을 우리말로 옮겼다(https://asgi.readthedocs.io/en/latest/specs/main.html#abstract).

## 헷갈리는 것·비교
- 기본 명세는 서버와 응용이 주고받는 API를 정하고, 프로토콜마다 하위 명세가 메시지 부호화를 정한다.
- WSGI는 HTTP식 요청·응답 주기에 묶인 동기 인터페이스이고, ASGI는 그 한계를 넘으려 한다. 같은 명세의 Rationale 절이 이렇게 적는다.

## 관계
- 관련: [[WSGI]]. 자료: Rationale 절이 WSGI 설계가 HTTP식 요청·응답 주기에 묶여 있어 ASGI가 단순한 응용 인터페이스를 지키면서 이를 넘으려 한다고 적는다.
- 이것을 먼저 알아야 하는 것: [[Uvicorn]]. 정의 견줌: 정의가 ASGI를 쓴다.
- 상위(사례): [[인터페이스]]. 정의 견줌: 정의가 「…사이의 표준 인터페이스다」로 끝나고, ASGI 명세가 정한 인터페이스 하나라 인터페이스 부류의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `asgi`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
