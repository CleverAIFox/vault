---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["웹 스코프", "web scope"]
en_label: "web-aware scope"
definition: "웹을 아는(web-aware) Spring ApplicationContext 구현에서만 쓸 수 있는 빈 스코프로, request, session, application, websocket 스코프를 이른다."
scope_note: "같은 쪽의 표는 request를 HTTP 요청 하나의 수명, session을 HTTP Session의 수명, application을 ServletContext의 수명, websocket을 WebSocket의 수명에 빈 정의 하나를 맞추는 스코프로 적는다. 일반 Spring IoC 컨테이너에서 쓰면 IllegalStateException이 난다."
broader_generic: ["[[빈 스코프]]"]
derives_from: ["[[Spring Framework 참조 문서(Spring)]]"]
---
# 웹 스코프(Spring)

> 한 줄 요약: HTTP 요청, 세션, ServletContext, WebSocket의 수명에 빈을 맞추는 Spring 스코프들이다.

## 정의
- 웹을 아는(web-aware) Spring ApplicationContext 구현에서만 쓸 수 있는 빈 스코프로, request, session, application, websocket 스코프를 이른다. [[Spring Framework 참조 문서(Spring)]]의 「Request, Session, Application, and WebSocket Scopes」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html#beans-factory-scopes-other).

## 헷갈리는 것·비교
- 같은 쪽의 표는 request를 HTTP 요청 하나의 수명, session을 HTTP Session의 수명, application을 ServletContext의 수명, websocket을 WebSocket의 수명에 빈 정의 하나를 맞추는 스코프로 적는다. 일반 Spring IoC 컨테이너에서 쓰면 IllegalStateException이 난다.

## 관계
- 상위(종류): [[빈 스코프]]. 자료: 같은 쪽이 'The Spring Framework supports six scopes, four of which are available only if you use a web-aware ApplicationContext'라고 적어 웹 스코프를 빈 스코프의 일부 종류로 든다.

## 키워드 출처
- vault#36 교안 키워드 `web-scope`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
