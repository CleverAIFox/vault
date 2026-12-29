---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["protected"]
en_label: "protected access"
definition: "protected로 선언한 멤버나 생성자에 대해, 그것을 선언한 클래스가 속한 패키지 안에서의 접근과 §6.6.2가 정한 접근만 허용하는 Java의 접근 수준이다."
scope_note: "패키지 밖 접근의 자세한 규칙은 §6.6.2(protected 멤버 객체의 구현을 맡은 코드만 접근)를 따른다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「접근 수준」 노트가 없다. 접근 제어(Java)는 장치라서 정의와 JLS 문장이 그 부분이나 종류라고 적지 않는다."
related: ["[[접근 제어(Java)]]", "[[클래스]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# protected 접근(Java)

> 한 줄 요약: 같은 패키지와 하위 클래스에서 쓸 수 있게 하는 접근 수준이다.

## 정의
- protected로 선언한 멤버나 생성자에 대해, 그것을 선언한 클래스가 속한 패키지 안에서의 접근과 §6.6.2가 정한 접근만 허용하는 Java의 접근 수준이다. [[Java 언어 명세 SE 21(Oracle)]]의 「6.6.1. Determining Accessibility」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1).

## 헷갈리는 것·비교
- 패키지 밖 접근의 자세한 규칙은 §6.6.2(protected 멤버 객체의 구현을 맡은 코드만 접근)를 따른다.

## 관계
- 관련: [[클래스]]. 자료: §6.6.2.1이 패키지 밖에서는 선언한 클래스 C의 하위 클래스 본문 안에서만 접근을 허용한다고 정한다.
- 관련: [[접근 제어(Java)]]. 자료: §6.6.1이 protected 멤버는 같은 패키지 안에서도 접근할 수 있다고 정해, 패키지 접근보다 넓다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「접근 수준」 노트가 없다. 접근 제어(Java)는 장치라서 정의와 JLS 문장이 그 부분이나 종류라고 적지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `protected-modifier`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
