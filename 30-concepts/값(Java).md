---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Java 값", "value (Java)"]
en_label: "value (Java)"
definition: "변수에 저장되고, 인자로 넘겨지고, 메서드가 돌려주고, 연산 대상이 되는 Java의 데이터 값으로, 기본 값과 참조 값 두 종류가 있다."
no_broader: "JLS가 값을 더 일반적인 개념의 종류로 부르지 않는다. 「데이터 값」이 [[데이터]]의 종류라는 자료 문장은 찾지 못했다."
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 값(Java)

> 한 줄 요약: Java 프로그램이 저장하고 주고받는 데이터 값이다.

## 정의
- 변수에 저장되고, 인자로 넘겨지고, 메서드가 돌려주고, 연산 대상이 되는 Java의 데이터 값으로, 기본 값과 참조 값 두 종류가 있다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.1. The Kinds of Types and Values」 설명에서 정리함(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.1).

## 관계
- 상위 없음: JLS가 값을 더 일반적인 개념의 종류로 부르지 않는다. 「데이터 값」이 [[데이터]]의 종류라는 자료 문장은 찾지 못했다.
- 하위(종류): [[기본값(Java)]]. 정의 견줌: 정의가 「…초기화되는 값이다」로 끝나며 JLS 4.12.5의 default value다. 상위어 「값」은 JLS의 값(값(Java))과 같은 뜻이다.
- 하위(종류): [[참조 값(Java)]]. 정의 견줌: 정의가 「…이루어진 Java의 값이다」로 끝난다. 자료: JLS 4.1 「two kinds of data values ...: primitive values (§4.2) and reference values (§4.3)」(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.1).

## 헷갈리는 것·비교
- SEVOCAB의 value는 측정 결과나 가치(worth)의 뜻이라 이 개념과 다르다.
