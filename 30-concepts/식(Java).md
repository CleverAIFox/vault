---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Java 식", "Java expression"]
en_label: "expression (Java)"
definition: "Java 프로그램 안에서 평가(실행)되는 요소로, 평가 결과는 변수, 값, 없음(void) 셋 가운데 하나를 나타낸다."
broader_partitive: ["[[컴퓨터 프로그램]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 식(Java)

> 한 줄 요약: Java에서 평가하면 변수나 값을 내거나 아무것도 내지 않는 구성이다.

## 정의
- Java 프로그램 안에서 평가(실행)되는 요소로, 평가 결과는 변수, 값, 없음(void) 셋 가운데 하나를 나타낸다. [[Java 언어 명세 SE 21(Oracle)]]의 「15.1. Evaluation, Denotation, and Result」 설명에서 정리함(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.1).

## 헷갈리는 것·비교
- [[식]](Python)은 늘 값으로 평가된다. Java 식은 void일 수 있다(15.1).

## 관계
- 상위(부분): [[컴퓨터 프로그램]]. 정의 견줌: 정의가 「Java 프로그램 안에서 평가되는 요소」로 프로그램을 전체로 든다. JLS 15.1 "an expression in a program".
- 하위(종류): [[메서드 호출식(Java)]]. 정의 견줌: 정의가 「…호출하는 데 쓰이는 Java의 식이다」로 끝나 상위어가 「Java 식」이다. 식(Java)는 void 식을 포함하므로 노트가 든 장애(void 메서드 호출식은 값이 없음)가 없다.
