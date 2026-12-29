---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "conversion (Java)"
definition: "자료형 S의 식을 컴파일 시점에 자료형 T인 것처럼 다룰 수 있게 하는 Java의 변환이다. 경우에 따라 실행 시점에 변환이 타당한지 검사하거나, 식의 실행 시점 값을 새 자료형 T에 맞는 형태로 옮기는 동작이 따른다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「변환」(conversion) 노트가 없다."
related: ["[[캐스트 식(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 형 변환(Java)

> 한 줄 요약: 한 자료형의 값을 다른 자료형처럼 쓰게 하는 Java의 규칙.

## 정의
- 자료형 S의 식을 컴파일 시점에 자료형 T인 것처럼 다룰 수 있게 하는 Java의 변환이다. 경우에 따라 실행 시점에 변환이 타당한지 검사하거나, 식의 실행 시점 값을 새 자료형 T에 맞는 형태로 옮기는 동작이 따른다. [[Java 언어 명세 SE 21(Oracle)]]의 「Chapter 5. Conversions and Contexts」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5).

## 관계
- 관련: [[캐스트 식(Java)]]. 자료: JLS §5.5가 캐스팅 문맥을 캐스트 식의 피연산자를 캐스트 연산자가 지정한 자료형으로 변환하게 하는 문맥으로 정한다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「변환」(conversion) 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `type-conversion`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
