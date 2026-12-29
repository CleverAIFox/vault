---
type: concept
created: 2026-12-29
area: ["design"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["has-a relationship", "HAS-A"]
en_label: "HAS-A relationship"
definition: "한 클래스가 다른 클래스의 인스턴스를 자기 속성의 하나로 「가지는」 두 클래스 사이의 관계다."
scope_note: "Think Java 14.6은 이 관계를 합성(composition)이라고도 부르고 「한 클래스의 인스턴스가 다른 클래스의 인스턴스에 대한 참조를 담는 것」이라 설명한다. 상속은 IS-A 관계라 부른다. UML 클래스 다이어그램에서 합성 화살표는 보통 화살촉으로 그린다고 적는다."
no_broader: "클래스 사이 관계를 정의한 노트가 없다. 「관계(데이터베이스)」는 SQL 객체라 뜻이 다르다."
prerequisites: ["[[클래스]]"]
derives_from: ["[[Think Java 2판(Downey·Mayfield)]]"]
---
# HAS-A 관계

> 한 줄 요약: 한 클래스가 다른 클래스의 객체를 속성으로 갖는 관계다.

## 정의
- 한 클래스가 다른 클래스의 인스턴스를 자기 속성의 하나로 「가지는」 두 클래스 사이의 관계다. [[Think Java 2판(Downey·Mayfield)]]의 「14.6 Class Relationships; 14.7 Vocabulary」 설명에서 정리함(https://chrismayfield.github.io/ThinkJava2/ch14.html#vocabulary).

## 관계
- 상위 없음: 클래스 사이 관계를 정의한 노트가 없다. 「관계(데이터베이스)」는 SQL 객체라 뜻이 다르다.
- 먼저 알 것: [[클래스]]. 정의 견줌: 정의가 클래스와 그 인스턴스를 쓴다.

## 헷갈리는 것·비교
- Think Java 14.6은 이 관계를 합성(composition)이라고도 부르고 「한 클래스의 인스턴스가 다른 클래스의 인스턴스에 대한 참조를 담는 것」이라 설명한다. 상속은 IS-A 관계라 부른다. UML 클래스 다이어그램에서 합성 화살표는 보통 화살촉으로 그린다고 적는다.
- 기존 [[객체 합성]]은 ODP 참조 모델의 뜻(객체들을 결합해 새 객체를 냄)이라 이 노트와 잇지 않았다. UML의 합성 집약(composite aggregation)은 OMG 원문을 읽지 못해 따로 미뤘다. IS-A 관계(상속)와 다르다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `has-a-relationship`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
