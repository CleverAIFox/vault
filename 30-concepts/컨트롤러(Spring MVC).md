---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/information-systems"]
tags: []
alt_labels: ["애노테이션 컨트롤러", "annotated controller", "Spring MVC 컨트롤러"]
en_label: "controller"
definition: "@Controller나 @RestController를 붙인 Spring MVC 구성 요소로, 애노테이션으로 요청 매핑, 요청 입력, 예외 처리 등을 표현한다."
scope_note: "애노테이션 컨트롤러는 기반 클래스를 상속하거나 특정 인터페이스를 구현할 필요가 없다. Declaration 절은 @Controller 스테레오타입이 클래스의 역할이 웹 구성 요소임을 나타내고 컴포넌트 스캔으로 자동 등록된다고 적는다. MVC 패턴 일반의 컨트롤러가 아니라 Spring MVC의 구성 요소를 가리킨다."
broader_generic: ["[[빈(Spring)]]"]
related: ["[[뷰 리졸버]]", "[[ResponseEntity]]"]
derives_from: ["[[Spring Framework 참조 문서(Spring)]]"]
---
# 컨트롤러(Spring MVC)

> 한 줄 요약: Spring MVC에서 웹 요청을 받아 처리하는 애노테이션 기반 구성 요소다.

## 정의
- @Controller나 @RestController를 붙인 Spring MVC 구성 요소로, 애노테이션으로 요청 매핑, 요청 입력, 예외 처리 등을 표현한다. [[Spring Framework 참조 문서(Spring)]]의 「Annotated Controllers」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html).

## 헷갈리는 것·비교
- 애노테이션 컨트롤러는 기반 클래스를 상속하거나 특정 인터페이스를 구현할 필요가 없다. Declaration 절은 @Controller 스테레오타입이 클래스의 역할이 웹 구성 요소임을 나타내고 컴포넌트 스캔으로 자동 등록된다고 적는다. MVC 패턴 일반의 컨트롤러가 아니라 Spring MVC의 구성 요소를 가리킨다.

## 관계
- 관련: [[ResponseEntity]]. 자료: 정의가 @Controller 메서드에서 쓴다고 적는다.
- 관련: [[뷰 리졸버]]. 정의 견줌: 같은 쪽 앞 절의 예시 컨트롤러가 뷰 이름을 돌려주고, 뷰 리졸버가 그 이름을 실제 뷰로 대응시킨다.
- 상위(종류): [[빈(Spring)]]. 자료: Spring Framework 참조 문서(Annotated Controllers > Declaration): 「You can define controller beans by using a standard Spring bean definition in the Servlet’s WebApplicationContext. ... To enable auto-detection of such @Controller beans, you can add component scanning」(https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann.html).

## 키워드 출처
- vault#36 교안 키워드 `controller`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
