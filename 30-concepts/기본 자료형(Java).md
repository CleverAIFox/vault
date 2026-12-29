---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["primitive type", "byte 자료형(Java)", "byte", "byte type", "short 자료형(Java)", "short", "short type", "int 자료형(Java)", "int type", "long 자료형(Java)", "long", "long type", "char 자료형(Java)", "char", "char type", "float 자료형(Java)", "float", "float type", "double 자료형(Java)", "double", "double type"]
en_label: "primitive type"
definition: "Java 언어가 미리 정의하고 예약된 키워드로 이름을 붙인 자료형이다."
scope_note: "§4.2는 수치 자료형(정수 계열과 부동소수점)과 boolean을 기본 자료형으로 든다. boolean은 따로 노트가 없다."
broader_generic: ["[[자료형]]"]
related: ["[[16진 숫자 표기(Java)]]", "[[시프트 연산자(Java)]]", "[[나머지 연산자(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 기본 자료형(Java)

> 한 줄 요약: Java가 키워드로 미리 정해 둔 자료형이다.

## 정의
- Java 언어가 미리 정의하고 예약된 키워드로 이름을 붙인 자료형이다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.2. Primitive Types and Values」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2).

## 헷갈리는 것·비교
- §4.2는 수치 자료형(정수 계열과 부동소수점)과 boolean을 기본 자료형으로 든다. boolean은 따로 노트가 없다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 비고 |
| --- | --- | --- | --- | --- |
| byte 자료형(Java) | byte type | 값이 8비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -128부터 127까지다. | [[Java 언어 명세 SE 21(Oracle)]] 「4.2. Primitive Types and Values; 4.2.1. Integral Types and Values」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1 | 정의 문장은 §4.2에, 범위는 §4.2.1에 있다. URL은 범위를 적은 §4.2.1을 가리킨다. |
| short 자료형(Java) | short type | 값이 16비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -32768부터 32767까지다. | [[Java 언어 명세 SE 21(Oracle)]] 「4.2. Primitive Types and Values; 4.2.1. Integral Types and Values」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1 | 정의 문장은 §4.2에, 범위는 §4.2.1에 있다. URL은 범위를 적은 §4.2.1을 가리킨다. |
| int 자료형(Java) | int type | 값이 32비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -2147483648부터 2147483647까지다. | [[Java 언어 명세 SE 21(Oracle)]] 「4.2. Primitive Types and Values; 4.2.1. Integral Types and Values」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1 | 정의 문장은 §4.2에, 범위는 §4.2.1에 있다. URL은 범위를 적은 §4.2.1을 가리킨다. |
| long 자료형(Java) | long type | 값이 64비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -9223372036854775808부터 9223372036854775807까지다. | [[Java 언어 명세 SE 21(Oracle)]] 「4.2. Primitive Types and Values; 4.2.1. Integral Types and Values」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1 | 정의 문장은 §4.2에, 범위는 §4.2.1에 있다. URL은 범위를 적은 §4.2.1을 가리킨다. |
| char 자료형(Java) | char type | 값이 UTF-16 코드 단위를 나타내는 16비트 부호 없는 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 '\u0000'부터 '\uffff'까지, 곧 0부터 65535까지다. | [[Java 언어 명세 SE 21(Oracle)]] 「4.2. Primitive Types and Values; 4.2.1. Integral Types and Values」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1 | JLS는 char를 정수 계열 자료형(integral type)으로 분류한다. 정의 문장은 §4.2에, 범위는 §4.2.1에 있다. |
| float 자료형(Java) | float type | 값이 32비트 IEEE 754 binary32 부동소수점 수와 정확히 대응하는 Java의 부동소수점 기본 자료형이다. | [[Java 언어 명세 SE 21(Oracle)]] 「4.2. Primitive Types and Values」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2 | Java SE 15부터는 IEEE 754 2019년 판을 따른다(§4.2.3). 양·음의 0, 양·음의 무한대, NaN 값도 이 자료형의 값에 든다(§4.2.3). |
| double 자료형(Java) | double type | 값이 64비트 IEEE 754 binary64 부동소수점 수와 정확히 대응하는 Java의 부동소수점 기본 자료형이다. | [[Java 언어 명세 SE 21(Oracle)]] 「4.2. Primitive Types and Values」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2 | Java SE 15부터는 IEEE 754 2019년 판을 따른다(§4.2.3). 양·음의 0, 양·음의 무한대, NaN 값도 이 자료형의 값에 든다(§4.2.3). |

## 관계
- 관련: [[16진 숫자 표기(Java)]]. 자료: §3.10.1이 정수 리터럴은 접미사 L이나 l이 없으면 int 자료형이라고 정한다. (옛 「int 자료형(Java)」에서 옮김)
- 관련: [[시프트 연산자(Java)]]. 자료: §15.19가 시프트 식의 자료형은 왼쪽 피연산자의 승격된 자료형이라 정하고, §4.2.2가 시프트 연산 결과를 int나 long으로 든다. (옛 「int 자료형(Java)」에서 옮김)
- 관련: [[16진 숫자 표기(Java)]]. 자료: §3.10.1이 정수 리터럴에 접미사 L이나 l이 붙으면 long 자료형이라고 정한다. (옛 「long 자료형(Java)」에서 옮김)
- 관련: [[시프트 연산자(Java)]]. 자료: §4.2.2가 시프트 연산자를 결과가 int나 long인 정수 연산자로 든다. (옛 「long 자료형(Java)」에서 옮김)
- 관련: [[나머지 연산자(Java)]]. 자료: §15.17.3이 Java의 나머지 연산자는 C·C++과 달리 부동소수점 피연산자도 받는다고 적는다. (옛 「float 자료형(Java)」에서 옮김)
- 상위(종류): [[자료형]]. 정의 견줌: 정의가 「…이름을 붙인 자료형이다」로 끝나 상위어가 자료형이다.

## 키워드 출처
- vault#36 교안 키워드 `byte-type`, `short-type`, `int-type`, `long-type`, `char-type`, `float-type`, `double-type`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
