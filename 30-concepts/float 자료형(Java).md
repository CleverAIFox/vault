---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["float"]
en_label: "float type"
definition: "값이 32비트 IEEE 754 binary32 부동소수점 수와 정확히 대응하는 Java의 부동소수점 기본 자료형이다."
scope_note: "Java SE 15부터는 IEEE 754 2019년 판을 따른다(§4.2.3). 양·음의 0, 양·음의 무한대, NaN 값도 이 자료형의 값에 든다(§4.2.3)."
related: ["[[나머지 연산자(Java)]]", "[[double 자료형(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# float 자료형(Java)

> 한 줄 요약: 32비트 IEEE 754 binary32 부동소수점 수를 담는 Java 기본 자료형이다.

## 정의
- 값이 32비트 IEEE 754 binary32 부동소수점 수와 정확히 대응하는 Java의 부동소수점 기본 자료형이다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.2. Primitive Types and Values」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2).

## 헷갈리는 것·비교
- Java SE 15부터는 IEEE 754 2019년 판을 따른다(§4.2.3). 양·음의 0, 양·음의 무한대, NaN 값도 이 자료형의 값에 든다(§4.2.3).

## 관계
- 관련: [[double 자료형(Java)]]. 자료: JLS §4.2.3이 float와 double을 함께 부동소수점 자료형(floating-point types)으로 정한다
- 관련: [[나머지 연산자(Java)]]. 자료: §15.17.3이 Java의 나머지 연산자는 C·C++과 달리 부동소수점 피연산자도 받는다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `float-type`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
