---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Spring 빈", "bean", "Spring bean"]
en_label: "bean (Spring)"
definition: "Spring IoC 컨테이너가 인스턴스화하고, 조립하고, 관리하는 객체다."
no_broader: "정의의 상위어 「객체」는 Java 객체의 뜻이고, [[객체]]는 Python 용어집의 정의(상태와 동작을 가진 모든 데이터)라 같은 뜻이라는 자료 문장이 없어 잇지 않는다."
related: ["[[빈 스코프]]"]
derives_from: ["[[Spring Framework 참조 문서(Spring)]]"]
---
# 빈(Spring)

> 한 줄 요약: Spring 컨테이너가 만들고 엮고 관리하는 객체다.

## 정의
- Spring IoC 컨테이너가 인스턴스화하고, 조립하고, 관리하는 객체다. [[Spring Framework 참조 문서(Spring)]]의 「Introduction to the Spring IoC Container and Beans」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/reference/core/beans/introduction.html).

## 관계
- 상위 없음: 정의의 상위어 「객체」는 Java 객체의 뜻이고, [[객체]]는 Python 용어집의 정의(상태와 동작을 가진 모든 데이터)라 같은 뜻이라는 자료 문장이 없어 잇지 않는다.
- 관련: [[빈 스코프]]. 자료: 빈 스코프 노트의 정의가 「한 빈 정의로부터 만들어지는 객체의 범위」다.
- 하위(종류): [[지연 초기화 빈]]. 자료: Spring Framework 참조 문서: 「A lazy-initialized bean tells the IoC container to create a bean instance when it is first requested, rather than at startup.」 노트 정의의 상위어 「싱글턴 빈」도 빈이다(https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-lazy-init.html).
- 하위(종류): [[컨트롤러(Spring MVC)]]. 자료: Spring Framework 참조 문서(Annotated Controllers > Declaration): 「You can define controller beans by using a standard Spring bean definition in the Servlet’s WebApplicationContext. ... To enable auto-detection of such @Controller beans, you can add component scanning」(https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann.html).
