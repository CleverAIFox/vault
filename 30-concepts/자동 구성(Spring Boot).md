---
type: concept
created: 2026-12-28
area: ["construction", "configuration", "management"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["자동 구성", "자동 설정", "auto-configuration"]
en_label: "auto-configuration"
definition: "추가한 jar 의존성에 따라 Spring 응용을 자동으로 구성하려는 Spring Boot의 기능이다."
scope_note: "@EnableAutoConfiguration이나 @SpringBootApplication을 붙여 켠다. 자동 구성은 비침습적이어서, 직접 정의한 구성(예: 자체 DataSource 빈)이 있으면 해당 부분의 자동 구성이 물러난다."
broader_partitive: ["[[스프링 부트]]"]
derives_from: ["[[Spring Boot 참조 문서(Spring)]]"]
---
# 자동 구성(Spring Boot)

> 한 줄 요약: Spring Boot가 클래스패스의 라이브러리를 보고 설정을 알아서 채우는 기능이다.

## 정의
- 추가한 jar 의존성에 따라 Spring 응용을 자동으로 구성하려는 Spring Boot의 기능이다. [[Spring Boot 참조 문서(Spring)]]의 「Auto-configuration」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-boot/reference/using/auto-configuration.html).

## 헷갈리는 것·비교
- @EnableAutoConfiguration이나 @SpringBootApplication을 붙여 켠다. 자동 구성은 비침습적이어서, 직접 정의한 구성(예: 자체 DataSource 빈)이 있으면 해당 부분의 자동 구성이 물러난다.

## 관계
- 상위(부분): [[스프링 부트]]. 자료: 같은 쪽이 'Spring Boot auto-configuration'이라고 이름 붙여 Spring Boot의 기능으로 설명한다.

## 키워드 출처
- vault#36 교안 키워드 `auto-configuration`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
