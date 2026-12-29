---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/information-systems"]
tags: []
alt_labels: ["Web Server Gateway Interface", "Python Web Server Gateway Interface"]
en_label: "Web Server Gateway Interface"
definition: "여러 웹 서버 사이에서 웹 응용의 이식성을 높이려고 정한, 웹 서버와 Python 웹 응용·프레임워크 사이의 표준 인터페이스다."
scope_note: "PEP 3333은 PEP 333을 갱신한 판(v1.0.1)이다."
broader_instantial: ["[[인터페이스]]"]
related: ["[[ASGI]]"]
derives_from: ["[[Python 웹 서버 게이트웨이 인터페이스(PEP 3333)]]"]
---
# WSGI

> 한 줄 요약: Python 웹 응용과 웹 서버를 잇는 표준 규약이다.

## 정의
- 여러 웹 서버 사이에서 웹 응용의 이식성을 높이려고 정한, 웹 서버와 Python 웹 응용·프레임워크 사이의 표준 인터페이스다. [[Python 웹 서버 게이트웨이 인터페이스(PEP 3333)]]의 「Abstract」 항목을 우리말로 옮겼다(https://peps.python.org/pep-3333/#abstract).

## 헷갈리는 것·비교
- PEP 3333은 PEP 333을 갱신한 판(v1.0.1)이다.

## 관계
- 관련: [[ASGI]]. 자료: Rationale 절이 WSGI 설계가 HTTP식 요청·응답 주기에 묶여 있어 ASGI가 단순한 응용 인터페이스를 지키면서 이를 넘으려 한다고 적는다.
- 상위(사례): [[인터페이스]]. 정의 견줌: 정의가 「…사이의 표준 인터페이스다」로 끝나고, PEP 3333이 정한 인터페이스 하나라 인터페이스 부류의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `wsgi`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
