---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/information-systems"]
tags: []
alt_labels: ["응답 엔티티"]
en_label: "ResponseEntity"
definition: "HttpEntity에 HTTP 상태 코드를 더한 Spring 클래스로, RestTemplate과 @Controller 메서드에서 쓴다."
scope_note: "참조 문서는 ResponseEntity를 @ResponseBody와 같되 상태와 헤더를 함께 가진 것으로 설명한다(https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/responseentity.html)."
broader_instantial: ["[[클래스]]"]
related: ["[[HTTP 상태 코드]]", "[[컨트롤러(Spring MVC)]]"]
derives_from: ["[[Spring Framework API 문서(Spring)]]"]
---
# ResponseEntity

> 한 줄 요약: 본문과 헤더에 상태 코드까지 담는 Spring의 HTTP 응답 객체다.

## 정의
- HttpEntity에 HTTP 상태 코드를 더한 Spring 클래스로, RestTemplate과 @Controller 메서드에서 쓴다. [[Spring Framework API 문서(Spring)]]의 「Class ResponseEntity<T>」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/http/ResponseEntity.html).

## 헷갈리는 것·비교
- 참조 문서는 ResponseEntity를 @ResponseBody와 같되 상태와 헤더를 함께 가진 것으로 설명한다(https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/responseentity.html).

## 관계
- 관련: [[HTTP 상태 코드]]. 자료: 정의가 HttpEntity에 HttpStatusCode 상태 코드를 더한 것이라고 적는다.
- 관련: [[컨트롤러(Spring MVC)]]. 자료: 정의가 @Controller 메서드에서 쓴다고 적는다.
- 상위(사례): [[클래스]]. 정의 견줌: 정의가 「…Spring 클래스로」라 하고, ResponseEntity는 Spring이 정한 클래스 하나라 클래스 부류의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `response-entity`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
