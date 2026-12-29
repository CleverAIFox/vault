---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["참조", "reference"]
en_label: "reference value"
definition: "객체(클래스 인스턴스나 배열)를 가리키는 포인터와, 어떤 객체도 가리키지 않는 특별한 null 참조로 이루어진 Java의 값이다."
scope_note: "JLS에서 객체는 클래스 인스턴스나 배열이다(§4.3.1)."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「값」(value) 노트가 없다."
prerequisites: ["[[객체]]"]
related: ["[[캐스트 식(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 참조 값(Java)

> 한 줄 요약: 객체를 가리키는 값이다.

## 정의
- 객체(클래스 인스턴스나 배열)를 가리키는 포인터와, 어떤 객체도 가리키지 않는 특별한 null 참조로 이루어진 Java의 값이다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.3.1. Objects」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3.1).

## 헷갈리는 것·비교
- JLS에서 객체는 클래스 인스턴스나 배열이다(§4.3.1).

## 관계
- 먼저 알 것: [[객체]]. 자료: §4.3.1이 참조 값을 객체를 가리키는 포인터로 정한다.
- 하위(종류): [[null 참조(Java)]]. 자료: §4.3.1이 참조 값을 객체를 가리키는 포인터와 특별한 null 참조로 든다.
- 관련: [[캐스트 식(Java)]]. 자료: §15.16이 캐스트 식이 참조 값이 가리키는 객체의 클래스를 실행 시점에 검사한다고 정한다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「값」(value) 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `reference-value`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
