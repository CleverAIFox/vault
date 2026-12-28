---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["constructor"]
en_label: "constructor"
definition: "클래스의 인스턴스인 객체를 만드는 데 쓰이는 Java의 구성 요소다."
scope_note: "생성자 선언은 멤버가 아니어서 상속되지 않고, 숨김이나 오버라이딩의 대상도 아니다(§8.8)."
broader_partitive: ["[[클래스]]"]
related: ["[[클래스 인스턴스 생성식(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 생성자(Java)

> 한 줄 요약: 객체를 만들 때 쓰는 클래스의 구성 요소다.

## 정의
- 클래스의 인스턴스인 객체를 만드는 데 쓰이는 Java의 구성 요소다. [[Java 언어 명세 SE 21(Oracle)]]의 「8.8. Constructor Declarations」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.8).

## 헷갈리는 것·비교
- 생성자 선언은 멤버가 아니어서 상속되지 않고, 숨김이나 오버라이딩의 대상도 아니다(§8.8).
- [[메서드]]와 선언 모양이 비슷하지만 결과형이 없고 멤버가 아니다(§8.8).

## 관계
- 상위(부분): [[클래스]]. 정의 견줌: 생성자는 클래스 선언 안에서 선언되고 그 클래스의 인스턴스를 만드는 데 쓰이므로(§8.8) 늘 어떤 클래스의 부분이다. 표본 검사에서 related를 고쳤다
- 관련: [[클래스 인스턴스 생성식(Java)]]. 자료: §8.8이 생성자는 클래스 인스턴스 생성식 등으로 호출된다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `constructor`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
