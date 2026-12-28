---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://jakarta.ee/specifications/servlet/6.1/
creator: ["Jakarta Servlet Team"]
claim: "HTTP 요청과 응답을 처리하는 서버 쪽 API인 Jakarta Servlet과 서블릿, 서블릿 컨테이너, 필터를 정의한다."
checked: 2026-12-28
---
# Jakarta Servlet 명세 6.1(Eclipse Foundation)

> 한 줄 요약: HTTP 요청과 응답을 처리하는 서버 쪽 API인 Jakarta Servlet과 서블릿, 서블릿 컨테이너, 필터를 정의한다.

## 출처
- Jakarta Servlet Specification, Version 6.1, March 28, 2024
- 읽은 곳: https://jakarta.ee/specifications/servlet/6.1/, https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1.html (2026-12-28)

## 핵심
1. 6.1. What is a Filter?(https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1.html#what-is-a-filter): HTTP 요청, 응답, 헤더 정보의 내용을 바꿀 수 있는 재사용 가능한 코드 조각이다. 서블릿처럼 응답을 만들지 않고, 자원에 대한 요청과 자원의 응답을 고치거나 맞춘다.
2. Jakarta Servlet 6.1(https://jakarta.ee/specifications/servlet/6.1/): HTTP 요청과 응답을 처리하기 위한, Jakarta Servlet 명세가 정의하는 서버 쪽 API다.
3. 7. Sessions(https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1.html#sessions): 서블릿 컨테이너가 여러 세션 추적 방식 가운데 하나로 사용자의 세션을 추적하게 하면서도 애플리케이션 개발자를 어느 한 방식의 세부에 끌어들이지 않는, Jakarta Servlet 명세가 정의하는 인터페이스다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[필터(서블릿)]], [[서블릿 API]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[HttpSession(Jakarta Servlet)]]
