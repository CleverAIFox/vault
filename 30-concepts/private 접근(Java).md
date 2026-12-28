---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["private"]
en_label: "private access"
definition: "private으로 선언한 멤버나 생성자에 대해, 그 선언을 둘러싼 최상위 클래스나 인터페이스의 본문 안에서의 접근만 허용하는 Java의 접근 수준이다."
scope_note: "허용되는 경우는 이 밖에 그 최상위 클래스의 permits 절, 최상위 레코드 클래스의 레코드 구성 요소 목록이 있다(§6.6.1). private 멤버는 하위 클래스에 상속되지 않는다(§8.2)."
related: ["[[클래스]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# private 접근(Java)

> 한 줄 요약: 선언한 클래스 안에서만 쓸 수 있게 막는 접근 수준이다.

## 정의
- private으로 선언한 멤버나 생성자에 대해, 그 선언을 둘러싼 최상위 클래스나 인터페이스의 본문 안에서의 접근만 허용하는 Java의 접근 수준이다. [[Java 언어 명세 SE 21(Oracle)]]의 「6.6.1. Determining Accessibility」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1).

## 헷갈리는 것·비교
- 허용되는 경우는 이 밖에 그 최상위 클래스의 permits 절, 최상위 레코드 클래스의 레코드 구성 요소 목록이 있다(§6.6.1). private 멤버는 하위 클래스에 상속되지 않는다(§8.2).

## 관계
- 관련: [[클래스]]. 자료: §6.6.1이 private 멤버 접근을 그 선언을 둘러싼 최상위 클래스나 인터페이스 본문 안으로 한정한다.

## 키워드 출처
- vault#36 교안 키워드 `private-modifier`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
