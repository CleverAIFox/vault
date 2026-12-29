---
type: concept
created: 2026-12-28
area: ["construction", "design"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["어드바이스", "advice"]
en_label: "advice"
definition: "애스펙트가 특정 조인 포인트에서 하는 행동이다. 종류로 around, before, after 어드바이스가 있다."
scope_note: "AOP 용어이며 Spring에 한정되지 않는다. 같은 쪽은 애스펙트를 여러 클래스를 가로지르는 관심사를 모듈로 만든 것으로, 조인 포인트를 메서드 실행이나 예외 처리 같은 프로그램 실행 중의 한 지점으로 정의한다. Spring을 포함한 여러 AOP 프레임워크는 어드바이스를 인터셉터로 모델링한다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「행동」과 전체인 「애스펙트(AOP)」 노트가 없다."
related: ["[[타깃 객체(AOP)]]"]
derives_from: ["[[Spring Framework 참조 문서(Spring)]]"]
---
# 어드바이스(AOP)

> 한 줄 요약: 애스펙트가 정해진 실행 지점에서 끼워 넣어 하는 일이다.

## 정의
- 애스펙트가 특정 조인 포인트에서 하는 행동이다. 종류로 around, before, after 어드바이스가 있다. [[Spring Framework 참조 문서(Spring)]]의 「AOP Concepts: Advice」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/reference/core/aop/introduction-defn.html).

## 헷갈리는 것·비교
- AOP 용어이며 Spring에 한정되지 않는다. 같은 쪽은 애스펙트를 여러 클래스를 가로지르는 관심사를 모듈로 만든 것으로, 조인 포인트를 메서드 실행이나 예외 처리 같은 프로그램 실행 중의 한 지점으로 정의한다. Spring을 포함한 여러 AOP 프레임워크는 어드바이스를 인터셉터로 모델링한다.
- 포인트컷은 조인 포인트를 고르는 술어이고, 어드바이스는 고른 지점에서 실행되는 행동이다.

## 관계
- 관련: [[타깃 객체(AOP)]]. 자료: 같은 쪽이 타깃 객체를 하나 이상의 애스펙트가 어드바이스하는 객체로 정의한다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「행동」과 전체인 「애스펙트(AOP)」 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `aop-advice`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
