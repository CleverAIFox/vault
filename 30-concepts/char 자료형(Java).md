---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["char"]
en_label: "char type"
definition: "값이 UTF-16 코드 단위를 나타내는 16비트 부호 없는 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 '\\u0000'부터 '\\uffff'까지, 곧 0부터 65535까지다."
scope_note: "JLS는 char를 정수 계열 자료형(integral type)으로 분류한다. 정의 문장은 §4.2에, 범위는 §4.2.1에 있다."
related: ["[[int 자료형(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# char 자료형(Java)

> 한 줄 요약: UTF-16 코드 단위 하나를 담는 Java 기본 자료형이다.

## 정의
- 값이 UTF-16 코드 단위를 나타내는 16비트 부호 없는 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 '\u0000'부터 '\uffff'까지, 곧 0부터 65535까지다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.2. Primitive Types and Values; 4.2.1. Integral Types and Values」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1).

## 헷갈리는 것·비교
- JLS는 char를 정수 계열 자료형(integral type)으로 분류한다. 정의 문장은 §4.2에, 범위는 §4.2.1에 있다.

## 관계
- 관련: [[int 자료형(Java)]]. 자료: JLS §4.2.1이 byte, short, int, long, char를 함께 정수 계열 자료형(integral types)으로 묶는다

## 키워드 출처
- vault#36 교안 키워드 `char-type`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
