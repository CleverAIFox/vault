---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["자바 어노테이션", "애너테이션", "annotation"]
en_label: "annotation"
definition: "프로그램 요소에 정보를 연결하되 실행 시점에는 효과가 없는 표지다."
scope_note: "일반 어노테이션, 표지 어노테이션, 단일 요소 어노테이션 세 가지가 있다(§9.7)."
no_broader: "정의와 자료가 상위 개념을 말하지 않음: 정의의 상위어 「표지」 노트가 없다."
related: ["[[인터페이스(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 어노테이션(Java)

> 한 줄 요약: 코드 요소에 정보를 붙이는 @ 표지다.

## 정의
- 프로그램 요소에 정보를 연결하되 실행 시점에는 효과가 없는 표지다. [[Java 언어 명세 SE 21(Oracle)]]의 「9.7. Annotations」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.7).

## 헷갈리는 것·비교
- 일반 어노테이션, 표지 어노테이션, 단일 요소 어노테이션 세 가지가 있다(§9.7).
- [[데코레이터]]는 Python에서 함수를 바꾸는 함수로, 실행 시점에 효과가 있다.

## 관계
- 관련: [[인터페이스(Java)]]. 자료: §9.7이 어노테이션은 어노테이션 인터페이스의 한 인스턴스를 나타낸다고 정한다.
- 이것을 먼저 알아야 하는 것: [[기본 키 생성 전략(Jakarta Persistence)]]. 자료: 정의 문장이 이 전략을 GeneratedValue annotation으로 지정한다고 적는다.
- 상위 없음: 정의와 자료가 상위 개념을 말하지 않음: 정의의 상위어 「표지」 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `java-annotation`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
