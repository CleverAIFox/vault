---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["implements clause"]
en_label: "implements clause"
definition: "선언하는 클래스의 직접 상위 인터페이스 자료형을 지정하는, 클래스 선언의 선택적 절이다."
scope_note: "교안의 「인터페이스 구현」은 클래스가 implements 절로 인터페이스를 상위 인터페이스로 삼는 것을 가리킨다."
broader_partitive: ["[[클래스 선언(Java)]]"]
prerequisites: ["[[인터페이스(Java)]]"]
related: ["[[클래스]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# implements 절(Java)

> 한 줄 요약: 클래스가 구현할 인터페이스를 적는 부분이다.

## 정의
- 선언하는 클래스의 직접 상위 인터페이스 자료형을 지정하는, 클래스 선언의 선택적 절이다. [[Java 언어 명세 SE 21(Oracle)]]의 「8.1.5. Superinterfaces」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.5).

## 헷갈리는 것·비교
- 교안의 「인터페이스 구현」은 클래스가 implements 절로 인터페이스를 상위 인터페이스로 삼는 것을 가리킨다.

## 관계
- 먼저 알 것: [[인터페이스(Java)]]. 자료: §8.1.5가 implements 절의 각 자료형은 접근 가능한 인터페이스를 가리켜야 한다고 정한다.
- 관련: [[클래스]]. 자료: §8.1.5가 implements 절을 클래스 선언의 일부로 정한다.
- 상위(부분): [[클래스 선언(Java)]]. 정의 견줌: 정의가 「…클래스 선언의 선택적 절이다」로 전체를 클래스 선언이라 적는다. 자료: JLS 8.1.5 「The optional implements clause in a class declaration specifies the direct superinterface types of the class being declared.」(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.5).

## 키워드 출처
- vault#36 교안 키워드 `implements-keyword`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
