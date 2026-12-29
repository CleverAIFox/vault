---
type: source
created: 2026-12-28
area: ["construction", "design"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.spring.io/spring-framework/reference/
creator: ["Spring Framework 프로젝트"]
claim: "Spring Framework의 IoC 컨테이너와 빈, AOP, 웹 MVC, 데이터 접근(JDBC, 트랜잭션)의 개념과 쓰는 법을 설명한다."
checked: 2026-12-28
---
# Spring Framework 참조 문서(Spring)

> 한 줄 요약: Spring Framework의 IoC 컨테이너와 빈, AOP, 웹 MVC, 데이터 접근(JDBC, 트랜잭션)의 개념과 쓰는 법을 설명한다.

## 출처
- Spring Framework 참조 문서, 7.1.1(Stable) 판
- 읽은 곳: core/beans/introduction, core/beans/factory-scopes, core/beans/dependencies/factory-collaborators, factory-autowire, factory-lazy-init, core/aop/introduction-defn, web/webmvc/mvc-servlet/viewresolver, web/webmvc/mvc-controller, mvc-controller/ann, mvc-controller/ann-methods/responseentity, data-access/transaction/strategies, data-access/transaction/declarative/tx-propagation, data-access/jdbc/connections, data-access/jdbc/core (2026-12-28)

## 핵심
1. AOP Concepts: Advice(https://docs.spring.io/spring-framework/reference/core/aop/introduction-defn.html): 애스펙트가 특정 조인 포인트에서 하는 행동이다. 종류로 around, before, after 어드바이스가 있다.
2. AOP Concepts: Target object(https://docs.spring.io/spring-framework/reference/core/aop/introduction-defn.html): 하나 이상의 애스펙트가 어드바이스하는 객체다. 어드바이스된 객체(advised object)라고도 한다.
3. Bean Scopes(https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html): 한 빈 정의로부터 만들어지는 객체의 범위로, Java 클래스 수준에 박아 넣지 않고 구성으로 고르는 Spring 빈 정의의 설정이다.
4. Request, Session, Application, and WebSocket Scopes(https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html#beans-factory-scopes-other): 웹을 아는(web-aware) Spring ApplicationContext 구현에서만 쓸 수 있는 빈 스코프로, request, session, application, websocket 스코프를 이른다.
5. Dependency Injection(https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html): 객체가 자기 의존 대상(함께 일하는 다른 객체)을 생성자 인자, 팩토리 메서드 인자, 또는 생성 뒤에 설정되는 속성으로만 정의하고, 컨테이너가 빈을 만들 때 그 의존 대상을 넣어 주는 과정이다.
6. Autowiring Collaborators(https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-autowire.html): Spring 컨테이너가 ApplicationContext의 내용을 살펴 빈의 협력 대상(다른 빈)을 자동으로 찾아 연결하는 기능이다.
7. Lazy-initialized Beans(https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-lazy-init.html): 빈 정의에 지연 초기화를 표시해, IoC 컨테이너가 시작할 때가 아니라 처음 요청될 때 인스턴스를 만들게 한 싱글턴 빈이다.
8. View Resolution(https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet/viewresolver.html): 뷰 이름과 실제 뷰 사이의 대응을 제공하는 Spring MVC 인터페이스로, 특정 뷰 기술에 묶이지 않고 모델을 브라우저에 그리게 한다.
9. Annotated Controllers(https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html): @Controller나 @RestController를 붙인 Spring MVC 구성 요소로, 애노테이션으로 요청 매핑, 요청 입력, 예외 처리 등을 표현한다.
10. Using DataSource(https://docs.spring.io/spring-framework/reference/data-access/jdbc/connections.html#jdbc-datasource): JDBC 명세에 속한 일반화된 연결 팩토리로, 컨테이너나 프레임워크가 연결 풀링과 트랜잭션 관리 문제를 응용 코드에서 감추게 한다.
11. Understanding the Spring Framework Transaction Abstraction: TransactionDefinition – Propagation(https://docs.spring.io/spring-framework/reference/data-access/transaction/strategies.html): 트랜잭션 맥락이 이미 있을 때 트랜잭션 메서드가 실행되면 어떻게 동작할지를 정하는 설정이다. 예를 들어 기존 트랜잭션 안에서 계속 실행하거나, 기존 트랜잭션을 멈추고 새 트랜잭션을 만든다.
12. Introduction to the Spring IoC Container and Beans(https://docs.spring.io/spring-framework/reference/core/beans/introduction.html): Spring IoC 컨테이너가 인스턴스화하고, 조립하고, 관리하는 객체다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[어드바이스(AOP)]], [[타깃 객체(AOP)]], [[빈 스코프]], [[빈 스코프]], [[의존성 주입]], [[자동 와이어링]], [[지연 초기화 빈]], [[뷰 리졸버]], [[컨트롤러(Spring MVC)]], [[데이터 소스(JDBC)]], [[트랜잭션 전파]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[빈(Spring)]]
