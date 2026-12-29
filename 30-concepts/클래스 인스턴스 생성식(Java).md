---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["인스턴스 생성식", "new 식"]
en_label: "class instance creation expression"
definition: "클래스의 인스턴스인 새 객체를 만드는 데 쓰이는 Java의 식이다."
scope_note: "배열은 이 식이 아니라 배열 생성식으로 만든다(§4.3.1, §15.10.1)."
broader_generic: ["[[식]]"]
prerequisites: ["[[클래스]]"]
related: ["[[생성자(Java)]]", "[[객체]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 클래스 인스턴스 생성식(Java)

> 한 줄 요약: new로 클래스의 새 객체를 만드는 식이다.

## 정의
- 클래스의 인스턴스인 새 객체를 만드는 데 쓰이는 Java의 식이다. [[Java 언어 명세 SE 21(Oracle)]]의 「15.9. Class Instance Creation Expressions」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.9).

## 헷갈리는 것·비교
- 배열은 이 식이 아니라 배열 생성식으로 만든다(§4.3.1, §15.10.1).

## 관계
- 먼저 알 것: [[클래스]]. 자료: §15.9가 이 식이 클래스의 인스턴스를 만든다고 정한다.
- 관련: [[객체]]. 자료: §15.9가 이 식으로 새 객체를 만든다고 정한다.
- 관련: [[생성자(Java)]]. 자료: §8.8이 생성자는 클래스 인스턴스 생성식 등으로 호출된다고 적는다.
- 상위(종류): [[식]]. 정의 견줌: 정의가 「…Java의 식이다」로 끝나 상위어가 식이다. 식 노트의 정의는 언어 문법에 묶인 말이 없고, 이 식도 새 객체의 참조라는 값으로 평가된다(JLS §15.9).

## 키워드 출처
- vault#36 교안 키워드 `instantiation`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
