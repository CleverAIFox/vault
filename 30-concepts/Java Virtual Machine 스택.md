---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["JVM 스택", "JVM stack", "Java stack"]
en_label: "Java Virtual Machine stack"
definition: "Java Virtual Machine 스레드마다 그 스레드와 같은 때에 만들어지는 전용 스택으로, 프레임을 저장한다."
scope_note: "명세 초판에서는 Java stack이라고 불렀다(같은 절)."
broader_generic: ["[[자료구조]]"]
related: ["[[메서드 호출식(Java)]]"]
derives_from: ["[[Java 가상 머신 명세 SE 21(Oracle)]]"]
---
# Java Virtual Machine 스택

> 한 줄 요약: JVM 스레드마다 프레임을 쌓는 전용 스택이다.

## 정의
- Java Virtual Machine 스레드마다 그 스레드와 같은 때에 만들어지는 전용 스택으로, 프레임을 저장한다. [[Java 가상 머신 명세 SE 21(Oracle)]]의 「2.5.2. Java Virtual Machine Stacks」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.5.2).

## 헷갈리는 것·비교
- 명세 초판에서는 Java stack이라고 불렀다(같은 절).

## 관계
- 관련: [[메서드 호출식(Java)]]. 자료: 2.5.2절이 JVM 스택은 지역 변수와 부분 결과를 담고 메서드 호출과 반환에 한몫한다고 적는다.
- 상위(종류): [[자료구조]]. 자료: JVM 명세가 이것을 프레임을 넣고 빼기만 하는 스택이라 하고, NIST DADS가 stack을 자료구조로 분류하므로 자료구조의 한 종류다.
- 하위(부분): [[프레임(JVM)]]. 자료: JVM 명세가 프레임은 그것을 만든 스레드의 JVM 스택에서 할당되고 JVM 스택은 프레임을 저장한다고 적어, 프레임은 언제나 어떤 JVM 스택의 부분이다. 노트 정의에는 상위어가 없다.

## 키워드 출처
- vault#36 교안 키워드 `jvm-stack`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
