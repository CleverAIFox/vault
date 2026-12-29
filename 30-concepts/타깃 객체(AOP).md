---
type: concept
created: 2026-12-28
area: ["construction", "design"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["타깃 객체", "대상 객체", "advised object", "target object"]
en_label: "target object"
definition: "하나 이상의 애스펙트가 어드바이스하는 객체다. 어드바이스된 객체(advised object)라고도 한다."
scope_note: "Spring AOP는 실행 시점 프록시로 구현되므로, Spring AOP에서 타깃 객체는 언제나 프록시된 객체다."
broader_generic: ["[[객체]]"]
related: ["[[어드바이스(AOP)]]"]
derives_from: ["[[Spring Framework 참조 문서(Spring)]]"]
---
# 타깃 객체(AOP)

> 한 줄 요약: AOP에서 어드바이스가 적용되는 객체다.

## 정의
- 하나 이상의 애스펙트가 어드바이스하는 객체다. 어드바이스된 객체(advised object)라고도 한다. [[Spring Framework 참조 문서(Spring)]]의 「AOP Concepts: Target object」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/reference/core/aop/introduction-defn.html).

## 헷갈리는 것·비교
- Spring AOP는 실행 시점 프록시로 구현되므로, Spring AOP에서 타깃 객체는 언제나 프록시된 객체다.
- AOP 프록시는 애스펙트 계약을 구현하려고 AOP 프레임워크가 만든 객체이고, 타깃 객체는 그 프록시가 감싸는 원래 객체다.

## 관계
- 관련: [[어드바이스(AOP)]]. 자료: 같은 쪽이 타깃 객체를 하나 이상의 애스펙트가 어드바이스하는 객체로 정의한다.
- 상위(종류): [[객체]]. 정의 견줌: 정의가 「…어드바이스하는 객체다」로 끝나 상위어가 객체다. 객체 노트는 언어 일반의 뜻으로 쓴다(scope_note, vault#214).

## 키워드 출처
- vault#36 교안 키워드 `aop-target`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
