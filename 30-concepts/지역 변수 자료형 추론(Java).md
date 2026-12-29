---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["local-variable type inference", "Local-Variable Type Inference"]
en_label: "local-variable type inference"
definition: "초기화 식이 있는 지역 변수의 선언으로까지 넓힌 Java 언어의 자료형 추론이다."
scope_note: "JEP 286의 요약은 기능의 목표로 적혀 있다. var 예시(var list = new ArrayList<String>();)는 같은 JEP의 Goals 절에 있다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「자료형 추론」(type inference) 노트가 없다."
prerequisites: ["[[변수]]"]
derives_from: ["[[JEP 286 지역 변수 자료형 추론(OpenJDK)]]"]
---
# 지역 변수 자료형 추론(Java)

> 한 줄 요약: var 선언에서 지역 변수 자료형을 초기화 식으로 정하는 기능이다.

## 정의
- 초기화 식이 있는 지역 변수의 선언으로까지 넓힌 Java 언어의 자료형 추론이다. [[JEP 286 지역 변수 자료형 추론(OpenJDK)]]의 「JEP 286: Local-Variable Type Inference — Summary」 항목을 우리말로 옮겼다(https://openjdk.org/jeps/286#Summary).

## 헷갈리는 것·비교
- JEP 286의 요약은 기능의 목표로 적혀 있다. var 예시(var list = new ArrayList<String>();)는 같은 JEP의 Goals 절에 있다.

## 관계
- 먼저 알 것: [[변수]]. 정의 견줌: 정의가 지역 변수라는 용어를 쓴다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「자료형 추론」(type inference) 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `local-variable-type-inference`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
