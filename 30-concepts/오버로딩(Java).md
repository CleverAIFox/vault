---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["메서드 오버로딩", "method overloading"]
en_label: "overloading"
definition: "한 클래스의 두 메서드(같은 클래스에 선언했든, 상속했든, 하나는 선언하고 하나는 상속했든)가 이름은 같지만 시그니처가 오버라이드 동등(override-equivalent)하지 않은 상태다. 이때 그 메서드 이름이 오버로딩되었다고 한다."
scope_note: "호출할 메서드의 시그니처는 컴파일 시점에 인자의 개수와 컴파일 시점 자료형으로 정한다(§8.4.9, §15.12.2)."
prerequisites: ["[[메서드]]"]
related: ["[[메서드 호출식(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 오버로딩(Java)

> 한 줄 요약: 같은 이름에 시그니처가 다른 메서드가 한 클래스에 여럿 있는 것이다.

## 정의
- 한 클래스의 두 메서드(같은 클래스에 선언했든, 상속했든, 하나는 선언하고 하나는 상속했든)가 이름은 같지만 시그니처가 오버라이드 동등(override-equivalent)하지 않은 상태다. 이때 그 메서드 이름이 오버로딩되었다고 한다. [[Java 언어 명세 SE 21(Oracle)]]의 「8.4.9. Overloading」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.9).

## 헷갈리는 것·비교
- 호출할 메서드의 시그니처는 컴파일 시점에 인자의 개수와 컴파일 시점 자료형으로 정한다(§8.4.9, §15.12.2).
- [[메서드 오버라이딩(Java)]]은 상위 클래스 메서드를 하위 클래스가 같은 시그니처로 대신하는 것이다.

## 관계
- 먼저 알 것: [[메서드]]. 자료: §8.4.9가 오버로딩을 한 클래스의 두 메서드 사이의 관계로 정한다.
- 관련: [[메서드 호출식(Java)]]. 자료: §15.12가 컴파일 시점의 메서드 이름 결정이 메서드 오버로딩 때문에 복잡하다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `overloading`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
