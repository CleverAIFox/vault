---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["public"]
en_label: "public access"
definition: "public으로 선언한 멤버나 생성자에 접근을 허용하는 Java의 접근 수준이다. 접근 제어자가 없는 인터페이스 멤버는 모두 암묵적으로 public이다."
scope_note: "멤버 접근은 그 멤버를 가진 클래스나 인터페이스 자체에 접근할 수 있을 때만 성립한다(§6.6.1). 최상위 public 클래스를 다른 모듈에서 쓰려면 그 패키지가 내보내져야 한다(§6.6.1)."
related: ["[[인터페이스(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# public 접근(Java)

> 한 줄 요약: 어디서든 쓸 수 있게 여는 접근 수준이다.

## 정의
- public으로 선언한 멤버나 생성자에 접근을 허용하는 Java의 접근 수준이다. 접근 제어자가 없는 인터페이스 멤버는 모두 암묵적으로 public이다. [[Java 언어 명세 SE 21(Oracle)]]의 「6.6.1. Determining Accessibility」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1).

## 헷갈리는 것·비교
- 멤버 접근은 그 멤버를 가진 클래스나 인터페이스 자체에 접근할 수 있을 때만 성립한다(§6.6.1). 최상위 public 클래스를 다른 모듈에서 쓰려면 그 패키지가 내보내져야 한다(§6.6.1).

## 관계
- 관련: [[인터페이스(Java)]]. 자료: §6.6.1이 접근 수식어가 없는 인터페이스 멤버는 모두 암묵적으로 public이라고 정한다.

## 키워드 출처
- vault#36 교안 키워드 `public-modifier`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
