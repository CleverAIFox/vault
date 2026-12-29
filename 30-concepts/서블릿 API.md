---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/information-systems"]
tags: []
alt_labels: ["Servlet API", "Jakarta Servlet API"]
en_label: "Jakarta Servlet API"
definition: "HTTP 요청과 응답을 처리하기 위한, Jakarta Servlet 명세가 정의하는 서버 쪽 API다."
scope_note: "명세는 서블릿을 컨테이너가 관리하며 동적 내용을 만드는 Jakarta 기술 기반 웹 구성 요소로, Servlet 인터페이스를 이 API의 중심 추상으로 설명한다(https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1.html#the-servlet-interface)."
broader_instantial: ["[[API]]"]
related: ["[[필터(서블릿)]]", "[[HTTP]]"]
derives_from: ["[[Jakarta Servlet 명세 6.1(Eclipse Foundation)]]"]
---
# 서블릿 API

> 한 줄 요약: Java 서버에서 HTTP 요청과 응답을 다루는 표준 API다.

## 정의
- HTTP 요청과 응답을 처리하기 위한, Jakarta Servlet 명세가 정의하는 서버 쪽 API다. [[Jakarta Servlet 명세 6.1(Eclipse Foundation)]]의 「Jakarta Servlet 6.1」 항목을 우리말로 옮겼다(https://jakarta.ee/specifications/servlet/6.1/).

## 헷갈리는 것·비교
- 명세는 서블릿을 컨테이너가 관리하며 동적 내용을 만드는 Jakarta 기술 기반 웹 구성 요소로, Servlet 인터페이스를 이 API의 중심 추상으로 설명한다(https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1.html#the-servlet-interface).

## 관계
- 관련: [[HTTP]]. 자료: 정의가 HTTP 요청과 응답을 처리하는 API라고 적는다.
- 관련: [[필터(서블릿)]]. 자료: 명세 6장이 'The Jakarta Servlet API provides a lightweight framework for filtering active and static content'라고 적는다.
- 하위(부분): [[HttpSession(Jakarta Servlet)]]. 자료: 7장이 HttpSession 인터페이스를 이 명세(Jakarta Servlet)가 정의한다고 적는다.
- 상위(사례): [[API]]. 정의 견줌: 정의가 「…서버 쪽 API다」로 끝나고, Jakarta Servlet 명세가 정한 API 하나라 API 부류의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `servlet-api`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
