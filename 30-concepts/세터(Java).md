---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["setter", "변경자 메서드", "mutator", "set 메서드"]
en_label: "setter"
definition: "인스턴스 변수에 값을 대입하는 메서드다."
scope_note: "정식 이름은 변경자(mutator)이고 흔히 세터라 부른다. 관례상 something을 설정하는 메서드 이름은 setSomething이다(Think Java 11.4)."
related: ["[[게터(Java)]]"]
broader_generic: ["[[메서드]]"]
derives_from: ["[[Think Java 2판(Downey·Mayfield)]]"]
---
# 세터(Java)

> 한 줄 요약: 객체의 인스턴스 변수에 값을 넣는 메서드다.

## 정의
- 인스턴스 변수에 값을 대입하는 메서드다. [[Think Java 2판(Downey·Mayfield)]]의 「11.4 Getters and Setters; 11.9 Vocabulary」 설명에서 정리함(https://chrismayfield.github.io/ThinkJava2/ch11.html#vocabulary).

## 헷갈리는 것·비교
- 정식 이름은 변경자(mutator)이고 흔히 세터라 부른다. 관례상 something을 설정하는 메서드 이름은 setSomething이다(Think Java 11.4).
- 값을 돌려주는 게터(Java)와 짝이다.

## 관계
- 관련: [[게터(Java)]]. 자료: Think Java 11.4가 게터와 세터를 한 절에서 짝으로 설명한다.
- 상위(종류): [[메서드]]. 정의 견줌: 정의가 「…대입하는 메서드다」로 끝나 상위어가 메서드다. 메서드 노트의 scope_note가 그 정의(클래스 본문 안에서 정의한 함수)를 언어 일반의 뜻으로 쓴다고 적는다(vault#214).

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `accessor-method`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
