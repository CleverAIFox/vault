---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "method invocation expression"
definition: "클래스 메서드나 인스턴스 메서드를 호출하는 데 쓰이는 Java의 식이다."
no_broader: "정의의 상위어 「Java의 식」이 식 노트(값으로 평가되는 문법 조각)와 맞지 않는다. JLS에서 void 메서드 호출식은 값이 없으므로 모든 사례가 식 노트의 사례가 아니다."
prerequisites: ["[[메서드]]"]
related: ["[[오버로딩(Java)]]", "[[Java Virtual Machine 스택]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 메서드 호출식(Java)

> 한 줄 요약: 메서드를 부르는 식이다.

## 정의
- 클래스 메서드나 인스턴스 메서드를 호출하는 데 쓰이는 Java의 식이다. [[Java 언어 명세 SE 21(Oracle)]]의 「15.12. Method Invocation Expressions」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12).

## 헷갈리는 것·비교
- 교안의 「함수 호출」은 Java에서 이 식을 가리키는 경우가 많다.

## 관계
- 먼저 알 것: [[메서드]]. 자료: §15.12가 메서드 호출식을 클래스 메서드나 인스턴스 메서드를 호출하는 식으로 정한다.
- 관련: [[오버로딩(Java)]]. 자료: §15.12가 컴파일 시점의 메서드 이름 결정이 메서드 오버로딩 때문에 복잡하다고 적는다.
- 관련: [[Java Virtual Machine 스택]]. 자료: 2.5.2절이 JVM 스택은 지역 변수와 부분 결과를 담고 메서드 호출과 반환에 한몫한다고 적는다.
- 상위 없음: 정의의 상위어 「Java의 식」이 식 노트(값으로 평가되는 문법 조각)와 맞지 않는다. JLS에서 void 메서드 호출식은 값이 없으므로 모든 사례가 식 노트의 사례가 아니다.

## 키워드 출처
- vault#36 교안 키워드 `method-call`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
