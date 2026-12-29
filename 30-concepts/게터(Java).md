---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["getter", "접근자 메서드", "accessor", "get 메서드"]
en_label: "getter"
definition: "인스턴스 변수의 값을 돌려주는 메서드다."
scope_note: "정식 이름은 접근자(accessor)이고 흔히 게터라 부른다. 관례상 something이라는 변수를 돌려주는 메서드 이름은 getSomething이다(Think Java 11.4). 책은 인스턴스 변수를 private으로 두었을 때 다른 클래스가 값을 읽게 하려고 게터를 쓴다."
broader_generic: ["[[메서드]]"]
related: ["[[세터(Java)]]"]
derives_from: ["[[Think Java 2판(Downey·Mayfield)]]"]
---
# 게터(Java)

> 한 줄 요약: 객체의 인스턴스 변수 값을 읽어 돌려주는 메서드다.

## 정의
- 인스턴스 변수의 값을 돌려주는 메서드다. [[Think Java 2판(Downey·Mayfield)]]의 「11.4 Getters and Setters; 11.9 Vocabulary」 설명에서 정리함(https://chrismayfield.github.io/ThinkJava2/ch11.html#vocabulary).

## 헷갈리는 것·비교
- 정식 이름은 접근자(accessor)이고 흔히 게터라 부른다. 관례상 something이라는 변수를 돌려주는 메서드 이름은 getSomething이다(Think Java 11.4). 책은 인스턴스 변수를 private으로 두었을 때 다른 클래스가 값을 읽게 하려고 게터를 쓴다.
- 값을 대입하는 세터(Java)와 짝이다.

## 관계
- 상위(종류): [[메서드]]. 정의 견줌: 정의가 「…돌려주는 메서드다」로 끝나 상위어가 메서드다. 메서드 노트의 scope_note가 그 정의(클래스 본문 안에서 정의한 함수)를 언어 일반의 뜻으로 쓴다고 적는다(vault#214).
- 관련: [[세터(Java)]]. 자료: Think Java 11.4가 게터와 세터를 한 절에서 짝으로 설명한다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `accessor-method`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
