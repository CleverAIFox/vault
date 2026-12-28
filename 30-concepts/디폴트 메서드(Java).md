---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["default method", "기본 메서드(Java)"]
en_label: "default method"
definition: "인터페이스 안에 default 수식어로 선언한 인스턴스 메서드다. 본문은 늘 블록이며, 그 인터페이스를 구현하면서 이 메서드를 오버라이딩하지 않는 클래스에 기본 구현을 준다."
broader_partitive: ["[[인터페이스(Java)]]"]
related: ["[[메서드]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 디폴트 메서드(Java)

> 한 줄 요약: 인터페이스가 구현 클래스에 주는 기본 구현을 가진 메서드다.

## 정의
- 인터페이스 안에 default 수식어로 선언한 인스턴스 메서드다. 본문은 늘 블록이며, 그 인터페이스를 구현하면서 이 메서드를 오버라이딩하지 않는 클래스에 기본 구현을 준다. [[Java 언어 명세 SE 21(Oracle)]]의 「9.4. Method Declarations」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.4).

## 헷갈리는 것·비교
- JLS는 디폴트 메서드를 클래스에 선언하는 구체 메서드(concrete method)와 구별한다(§9.4).

## 관계
- 상위(부분): [[인터페이스(Java)]]. 자료: §9.4가 디폴트 메서드를 인터페이스 안에 선언한 메서드로 정한다.
- 관련: [[메서드]]. 정의 견줌: 디폴트 메서드는 인스턴스 메서드이지만 클래스가 아니라 인터페이스 본문에 선언된다는 점에서 메서드 노트의 정의(클래스 본문 안의 함수)와 갈린다.

## 키워드 출처
- vault#36 교안 키워드 `default-method`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
