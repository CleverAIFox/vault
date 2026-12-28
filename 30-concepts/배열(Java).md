---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["array", "배열 길이(Java)", "length of the array", "length of an array"]
en_label: "array"
definition: "이름 없는 변수(원소) 여러 개를 담고, 그 변수들을 음이 아닌 정수 인덱스를 쓰는 배열 접근식으로 가리키는, 동적으로 만들어지는 Java의 객체다."
scope_note: "배열의 모든 원소는 같은 자료형(원소 자료형)을 가지며, 원소 자료형이 T이면 배열 자료형은 T[]로 쓴다(10장 머리말)."
broader_generic: ["[[객체]]"]
related: ["[[기본값(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 배열(Java)

> 한 줄 요약: 같은 자료형의 값 여러 개를 번호로 꺼내 쓰는 객체다.

## 정의
- 이름 없는 변수(원소) 여러 개를 담고, 그 변수들을 음이 아닌 정수 인덱스를 쓰는 배열 접근식으로 가리키는, 동적으로 만들어지는 Java의 객체다. [[Java 언어 명세 SE 21(Oracle)]]의 「Chapter 10. Arrays」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html#jls-10).

## 헷갈리는 것·비교
- 배열의 모든 원소는 같은 자료형(원소 자료형)을 가지며, 원소 자료형이 T이면 배열 자료형은 T[]로 쓴다(10장 머리말).
- [[리스트(Python)]]는 Python의 내장 시퀀스다. Java 배열은 한 번 만들면 길이가 바뀌지 않는다(§10.2).

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 비고 |
| --- | --- | --- | --- | --- |
| 배열 길이(Java) | length of an array | 배열이 가진 원소의 개수다. 길이가 n이면 원소는 0부터 n - 1까지의 정수 인덱스로 가리킨다. | [[Java 언어 명세 SE 21(Oracle)]] 「Chapter 10. Arrays」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html#jls-10 | 배열 자료형은 원소 개수를 담은 public final 필드 length를 멤버로 가진다(§10.7). 길이는 0일 수 있다. |

## 관계
- 상위(종류): [[객체]]. 자료: 10장 머리말이 Java에서 배열은 객체라고 적는다.
- 이것을 먼저 알아야 하는 것: [[반복문(Java)]]. 자료: §14.14.2가 식의 자료형이 배열 자료형이거나 Iterable의 하위 자료형이어야 한다고 정한다.
- 관련: [[기본값(Java)]]. 자료: §4.12.5가 배열 원소도 만들어질 때 기본값으로 초기화된다고 정한다.

## 키워드 출처
- vault#36 교안 키워드 `array`, `array-length`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
