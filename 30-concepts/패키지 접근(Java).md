---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["default 접근", "package-private", "package access"]
en_label: "package access"
definition: "멤버나 생성자에 대한 접근을 그것을 선언한 클래스나 인터페이스가 속한 패키지 안에서만 허용하는 Java의 접근 수준이다. 클래스 멤버나 생성자에 접근 수식어를 붙이지 않으면 이 수준이 된다."
scope_note: "접근 수식어 없이 선언한 최상위 클래스나 인터페이스도 패키지 접근을 가진다(§6.6.1). 인터페이스 멤버는 접근 수식어가 없으면 public이 된다(§6.6.1)."
related: ["[[protected 접근(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 패키지 접근(Java)

> 한 줄 요약: 같은 패키지 안에서만 쓸 수 있게 하는 접근 수준이다.

## 정의
- 멤버나 생성자에 대한 접근을 그것을 선언한 클래스나 인터페이스가 속한 패키지 안에서만 허용하는 Java의 접근 수준이다. 클래스 멤버나 생성자에 접근 수식어를 붙이지 않으면 이 수준이 된다. [[Java 언어 명세 SE 21(Oracle)]]의 「6.6.1. Determining Accessibility」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1).

## 헷갈리는 것·비교
- 접근 수식어 없이 선언한 최상위 클래스나 인터페이스도 패키지 접근을 가진다(§6.6.1). 인터페이스 멤버는 접근 수식어가 없으면 public이 된다(§6.6.1).

## 관계
- 관련: [[protected 접근(Java)]]. 자료: §6.6.1이 protected 멤버는 같은 패키지 안에서도 접근할 수 있다고 정해, 패키지 접근보다 넓다.

## 키워드 출처
- vault#36 교안 키워드 `package-private-access`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
