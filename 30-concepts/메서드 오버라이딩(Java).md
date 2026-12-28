---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["오버라이딩", "method overriding"]
en_label: "overriding (by instance methods)"
definition: "클래스 C에 선언되었거나 C가 상속한 인스턴스 메서드가, C의 상위 클래스 A에 선언되었으나 C가 상속하지 않은 메서드에 대해, 자기 시그니처가 그 메서드 시그니처의 부분 시그니처이고 그 메서드가 public이거나 protected이거나 패키지 접근 조건(§8.4.8.1)을 채울 때 C에서 그 메서드를 재정의하는 관계다."
scope_note: "인터페이스에 선언된 메서드를 오버라이딩하는 경우는 같은 절의 둘째 조건 목록을 따른다(§8.4.8.1). 정적 메서드는 오버라이딩되지 않고, 오버라이딩되는 메서드가 static이면 컴파일 오류다(§8.4.8.1)."
prerequisites: ["[[메서드]]"]
related: ["[[클래스]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 메서드 오버라이딩(Java)

> 한 줄 요약: 하위 클래스가 상위 클래스의 메서드를 같은 시그니처로 다시 정의하는 것이다.

## 정의
- 클래스 C에 선언되었거나 C가 상속한 인스턴스 메서드가, C의 상위 클래스 A에 선언되었으나 C가 상속하지 않은 메서드에 대해, 자기 시그니처가 그 메서드 시그니처의 부분 시그니처이고 그 메서드가 public이거나 protected이거나 패키지 접근 조건(§8.4.8.1)을 채울 때 C에서 그 메서드를 재정의하는 관계다. [[Java 언어 명세 SE 21(Oracle)]]의 「8.4.8.1. Overriding (by Instance Methods)」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.8.1).

## 헷갈리는 것·비교
- 인터페이스에 선언된 메서드를 오버라이딩하는 경우는 같은 절의 둘째 조건 목록을 따른다(§8.4.8.1). 정적 메서드는 오버라이딩되지 않고, 오버라이딩되는 메서드가 static이면 컴파일 오류다(§8.4.8.1).
- [[오버로딩(Java)]]은 이름만 같고 시그니처가 다른 메서드가 함께 있는 것이다.

## 관계
- 먼저 알 것: [[메서드]]. 자료: §8.4.8.1이 오버라이딩을 인스턴스 메서드 사이의 관계로 정한다.
- 관련: [[클래스]]. 자료: §8.4.8.1이 오버라이딩의 조건으로 C가 A의 하위 클래스일 것을 든다.

## 키워드 출처
- vault#36 교안 키워드 `method-overriding`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
