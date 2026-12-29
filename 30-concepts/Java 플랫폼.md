---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Java platform", "자바 플랫폼"]
en_label: "Java platform"
definition: "다른 하드웨어 기반 플랫폼 위에서 도는, 소프트웨어만으로 된 플랫폼(프로그램이 실행되는 환경)으로, Java 가상 머신과 Java API 두 구성 요소로 이루어진다."
scope_note: "튜토리얼은 JVM이 Java 플랫폼의 바탕이며 여러 하드웨어 기반 플랫폼에 이식되고, API는 관련 클래스와 인터페이스를 패키지라는 라이브러리로 묶은 기성 소프트웨어 구성 요소의 큰 모음이라고 설명한다. API와 JVM이 프로그램을 밑의 하드웨어와 떼어 놓는다. 이 튜토리얼은 JDK 8 기준이다."
no_broader: "정의의 상위어 「플랫폼」이 실행 환경의 이름이나 별명이 아니고, 실행 환경 노트(특정 운영 환경에 맞춘 하드웨어·소프트웨어 구성)와 뜻이 같다고 보기 어렵다."
related: ["[[API]]"]
derives_from: ["[[Java 튜토리얼 Java 기술 소개(Oracle)]]"]
---
# Java 플랫폼

> 한 줄 요약: Java 프로그램이 그 위에서 도는, JVM과 Java API로 된 소프트웨어 환경이다.

## 정의
- 다른 하드웨어 기반 플랫폼 위에서 도는, 소프트웨어만으로 된 플랫폼(프로그램이 실행되는 환경)으로, Java 가상 머신과 Java API 두 구성 요소로 이루어진다. [[Java 튜토리얼 Java 기술 소개(Oracle)]]의 「About the Java Technology: The Java Platform」 설명에서 정리함(https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html).

## 관계
- 상위 없음: 정의의 상위어 「플랫폼」이 실행 환경의 이름이나 별명이 아니고, 실행 환경 노트(특정 운영 환경에 맞춘 하드웨어·소프트웨어 구성)와 뜻이 같다고 보기 어렵다.
- 관련: [[API]]. 자료: 튜토리얼이 Java API를 Java 플랫폼의 두 구성 요소 가운데 하나로 적는다.

## 헷갈리는 것·비교
- 튜토리얼은 JVM이 Java 플랫폼의 바탕이며 여러 하드웨어 기반 플랫폼에 이식되고, API는 관련 클래스와 인터페이스를 패키지라는 라이브러리로 묶은 기성 소프트웨어 구성 요소의 큰 모음이라고 설명한다. API와 JVM이 프로그램을 밑의 하드웨어와 떼어 놓는다. 이 튜토리얼은 JDK 8 기준이다.
- Java 프로그래밍 언어와 다르다. 튜토리얼은 Java 기술이 언어이자 플랫폼이라고 따로 적는다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `java-platform`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
