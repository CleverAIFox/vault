---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "int type"
definition: "값이 32비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -2147483648부터 2147483647까지다."
scope_note: "정의 문장은 §4.2에, 범위는 §4.2.1에 있다. URL은 범위를 적은 §4.2.1을 가리킨다."
related: ["[[16진 숫자 표기(Java)]]", "[[시프트 연산자(Java)]]", "[[byte 자료형(Java)]]", "[[short 자료형(Java)]]", "[[char 자료형(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# int 자료형(Java)

> 한 줄 요약: 32비트 부호 있는 정수를 담는 Java 기본 자료형이다.

## 정의
- 값이 32비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -2147483648부터 2147483647까지다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.2. Primitive Types and Values; 4.2.1. Integral Types and Values」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1).

## 헷갈리는 것·비교
- 정의 문장은 §4.2에, 범위는 §4.2.1에 있다. URL은 범위를 적은 §4.2.1을 가리킨다.

## 관계
- 관련: [[16진 숫자 표기(Java)]]. 자료: §3.10.1이 정수 리터럴은 접미사 L이나 l이 없으면 int 자료형이라고 정한다.
- 관련: [[byte 자료형(Java)]]. 자료: JLS §4.2.1이 byte, short, int, long, char를 함께 정수 계열 자료형(integral types)으로 묶는다
- 관련: [[char 자료형(Java)]]. 자료: JLS §4.2.1이 byte, short, int, long, char를 함께 정수 계열 자료형(integral types)으로 묶는다
- 관련: [[short 자료형(Java)]]. 자료: JLS §4.2.1이 byte, short, int, long, char를 함께 정수 계열 자료형(integral types)으로 묶는다
- 관련: [[시프트 연산자(Java)]]. 자료: §15.19가 시프트 식의 자료형은 왼쪽 피연산자의 승격된 자료형이라 정하고, §4.2.2가 시프트 연산 결과를 int나 long으로 든다.

## 키워드 출처
- vault#36 교안 키워드 `int-type`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
