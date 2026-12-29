---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["cast expression"]
en_label: "cast expression"
definition: "실행 시점에 한 수 자료형의 값을 다른 수 자료형의 비슷한 값으로 바꾸거나, 컴파일 시점에 식의 자료형이 boolean임을 확인하거나, 실행 시점에 참조 값이 지정한 참조 자료형(또는 그 목록)과 맞는 클래스의 객체나 기본 자료형 값을 담은 객체를 가리키는지 검사하는 Java의 식이다."
scope_note: "괄호와 그 안의 자료형을 캐스트 연산자라 한다(§15.16). 캐스트 문맥에서는 축소 기본 변환(narrowing primitive conversion)도 쓸 수 있다(§5.5)."
broader_generic: ["[[식]]"]
related: ["[[참조 값(Java)]]", "[[형 변환(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 캐스트 식(Java)

> 한 줄 요약: 괄호 안에 자료형을 적어 값을 그 자료형으로 바꾸는 식이다.

## 정의
- 실행 시점에 한 수 자료형의 값을 다른 수 자료형의 비슷한 값으로 바꾸거나, 컴파일 시점에 식의 자료형이 boolean임을 확인하거나, 실행 시점에 참조 값이 지정한 참조 자료형(또는 그 목록)과 맞는 클래스의 객체나 기본 자료형 값을 담은 객체를 가리키는지 검사하는 Java의 식이다. [[Java 언어 명세 SE 21(Oracle)]]의 「15.16. Cast Expressions」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.16).

## 헷갈리는 것·비교
- 괄호와 그 안의 자료형을 캐스트 연산자라 한다(§15.16). 캐스트 문맥에서는 축소 기본 변환(narrowing primitive conversion)도 쓸 수 있다(§5.5).
- 축소 기본 변환(§5.1.3)은 변환의 한 종류이고, 캐스트 식은 그 변환을 명시적으로 일으키는 식이다. 교안의 「명시적(축소) 형 변환」은 둘을 함께 가리킨다.

## 관계
- 관련: [[참조 값(Java)]]. 자료: §15.16이 캐스트 식이 참조 값이 가리키는 객체의 클래스를 실행 시점에 검사한다고 정한다.
- 관련: [[형 변환(Java)]]. 자료: JLS §5.5가 캐스팅 문맥을 캐스트 식의 피연산자를 캐스트 연산자가 지정한 자료형으로 변환하게 하는 문맥으로 정한다.
- 상위(종류): [[식]]. 정의 견줌: 정의가 「…Java의 식이다」로 끝나 상위어가 식이다. 식 노트의 정의(값으로 평가될 수 있는 문법 조각)는 Python 용어집에서 왔으나 언어 문법에 묶인 말이 없고, 캐스트 식도 값으로 평가된다(JLS §15.16).

## 키워드 출처
- vault#36 교안 키워드 `explicit-type-conversion`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
