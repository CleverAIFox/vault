---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["hexadecimal numeral", "16진수 표기"]
en_label: "hexadecimal numeral"
definition: "앞에 ASCII 문자 0x나 0X를 두고 그 뒤에 밑줄을 끼울 수 있는 ASCII 16진 숫자를 하나 이상 이어 쓴, 정수 리터럴의 숫자 표기다. 양의 정수, 0, 음의 정수를 나타낼 수 있다."
scope_note: "16진 숫자 a~f는 대소문자 어느 쪽으로 써도 된다(§3.10.1). 수 체계로서의 16진법 일반이 아니라 Java 소스 코드의 리터럴 표기를 가리킨다."
no_broader: "정의는 Java 정수 리터럴의 숫자 표기라 하나, 16진 숫자 표기는 16진 부동소수점 리터럴에도 쓰여(JLS 3.10.2 HexSignificand) [[정수 리터럴(Java)]]의 부분으로 두지 않는다. 리터럴(Python)은 다른 언어다."
related: ["[[기본 자료형(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 16진 숫자 표기(Java)

> 한 줄 요약: 0x로 시작해 16진 숫자로 정수를 적는 Java 표기다.

## 정의
- 앞에 ASCII 문자 0x나 0X를 두고 그 뒤에 밑줄을 끼울 수 있는 ASCII 16진 숫자를 하나 이상 이어 쓴, 정수 리터럴의 숫자 표기다. 양의 정수, 0, 음의 정수를 나타낼 수 있다. [[Java 언어 명세 SE 21(Oracle)]]의 「3.10.1. Integer Literals」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.1).

## 헷갈리는 것·비교
- 16진 숫자 a~f는 대소문자 어느 쪽으로 써도 된다(§3.10.1). 수 체계로서의 16진법 일반이 아니라 Java 소스 코드의 리터럴 표기를 가리킨다.

## 관계
- 관련: [[기본 자료형(Java)]]. 자료: §3.10.1이 정수 리터럴은 접미사 L이나 l이 없으면 int 자료형이라고 정한다.
- 관련: [[기본 자료형(Java)]]. 자료: §3.10.1이 정수 리터럴에 접미사 L이나 l이 붙으면 long 자료형이라고 정한다.
- 상위 없음: 정의는 Java 정수 리터럴의 숫자 표기라 하나, 16진 숫자 표기는 16진 부동소수점 리터럴에도 쓰여(JLS 3.10.2 HexSignificand) [[정수 리터럴(Java)]]의 부분으로 두지 않는다. 리터럴(Python)은 다른 언어다.

## 키워드 출처
- vault#36 교안 키워드 `hexadecimal-number`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
