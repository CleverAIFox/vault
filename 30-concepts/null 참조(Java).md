---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["null reference"]
en_label: "null reference"
definition: "어떤 객체도 가리키지 않는 특별한 참조 값이다."
scope_note: "식 null의 자료형은 이름이 없는 null 자료형이며, null 참조는 어떤 참조 자료형으로도 대입하거나 캐스트할 수 있다(§4.1). 참조 자료형 변수의 기본값은 null이다(§4.12.5)."
broader_generic: ["[[참조 값(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# null 참조(Java)

> 한 줄 요약: 아무 객체도 가리키지 않는 참조다.

## 정의
- 어떤 객체도 가리키지 않는 특별한 참조 값이다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.3.1. Objects」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3.1).

## 헷갈리는 것·비교
- 식 null의 자료형은 이름이 없는 null 자료형이며, null 참조는 어떤 참조 자료형으로도 대입하거나 캐스트할 수 있다(§4.1). 참조 자료형 변수의 기본값은 null이다(§4.12.5).
- JSON의 null은 데이터 교환 형식의 값으로, Java의 참조와 다르다.

## 관계
- 상위(종류): [[참조 값(Java)]]. 자료: §4.3.1이 참조 값을 객체를 가리키는 포인터와 특별한 null 참조로 든다.

## 키워드 출처
- vault#36 교안 키워드 `null-reference`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
