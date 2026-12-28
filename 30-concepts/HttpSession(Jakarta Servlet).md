---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["HttpSession"]
en_label: "HttpSession"
definition: "서블릿 컨테이너가 여러 세션 추적 방식 가운데 하나로 사용자의 세션을 추적하게 하면서도 애플리케이션 개발자를 어느 한 방식의 세부에 끌어들이지 않는, Jakarta Servlet 명세가 정의하는 인터페이스다."
broader_partitive: ["[[서블릿 API]]"]
related: ["[[HTTP 쿠키]]"]
derives_from: ["[[Jakarta Servlet 명세 6.1(Eclipse Foundation)]]"]
---
# HttpSession(Jakarta Servlet)

> 한 줄 요약: 서블릿 컨테이너가 사용자 세션을 추적하는 인터페이스다.

## 정의
- 서블릿 컨테이너가 여러 세션 추적 방식 가운데 하나로 사용자의 세션을 추적하게 하면서도 애플리케이션 개발자를 어느 한 방식의 세부에 끌어들이지 않는, Jakarta Servlet 명세가 정의하는 인터페이스다. [[Jakarta Servlet 명세 6.1(Eclipse Foundation)]]의 「7. Sessions」 항목을 우리말로 옮겼다(https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1.html#sessions).

## 헷갈리는 것·비교
- 「세션(데이터베이스)」은 클라이언트와 데이터베이스 백엔드 사이의 연결 상태다.

## 관계
- 상위(부분): [[서블릿 API]]. 자료: 7장이 HttpSession 인터페이스를 이 명세(Jakarta Servlet)가 정의한다고 적는다.
- 관련: [[HTTP 쿠키]]. 자료: 7.1.1절이 HTTP 쿠키를 통한 세션 추적이 가장 많이 쓰이는 방식이며 모든 서블릿 컨테이너가 지원해야 한다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `http-session`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
