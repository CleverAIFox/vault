---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://www.cosmicpython.com/book/chapter_02_repository.html
creator: ["Harry Percival", "Bob Gregory"]
claim: 고수준 모듈(도메인)이 저수준 모듈(인프라)에 의존하지 않게 의존을 뒤집고, 저장소 패턴으로 영속 저장을 추상화하면 도메인을 저장 기술과 떼어 가짜 저장소로 시험할 수 있다. 포트와 어댑터, 양파 아키텍처는 거의 같은 것을 가리킨다.
checked: 2026-12-26
---
# 저장소 패턴과 의존 역전(Percival·Gregory)

> 한 줄 요약: 파이썬에서 도메인 모델을 바깥 기술과 떼는 방법을 의존 역전 원칙과 저장소 패턴으로 보여 주는 책의 서론과 2장이다.

## 출처
- 저자·기관: Harry Percival, Bob Gregory, 『Architecture Patterns with Python』(O'Reilly Media). 누리집 책 소개에는 "cosmic python"이라는 이름도 쓴다.
- 판: 온라인판. 서문 페이지에 "Last updated 2023-11-24"가 있다. 인쇄판 출판 연도는 읽은 페이지에 없다(「확인 필요」).
- 사용 허락: 서문에 "The code (and the online version of the book) is licensed under a Creative Commons CC BY-NC-ND license."라고 적는다. 인쇄판은 허락 조건이 다르다고 적는다.
- 읽은 곳: 저자들이 운영하는 누리집의 무료 온라인판(2026-12-26)
  - 서론: https://www.cosmicpython.com/book/introduction.html
  - 2장: https://www.cosmicpython.com/book/chapter_02_repository.html
- 읽은 범위: 서론, 2장, 서문의 허락·출판사 문장. 1장과 3장 이후는 읽지 않았다. 쪽 번호가 없어 절 이름으로 적는다.

## 핵심
1. 의존 역전 원칙을 두 부분으로 적는다. "High-level modules should not depend on low-level modules. Both should depend on abstractions." "Abstractions should not depend on details. Instead, details should depend on abstractions."(서론, 「The Dependency Inversion Principle」)
2. "The Repository pattern is an abstraction over persistent storage." 예제에서는 ORM이 도메인 모델을 import하고, 그 반대는 아니다(2장).
3. 포트와 어댑터, 양파 아키텍처 등은 "pretty much names for the same thing, and they all boil down to the dependency inversion principle"이라고 적는다. 포트는 애플리케이션과 떼어 내려는 것 사이의 인터페이스이고, 어댑터는 그 뒤의 구현이다. 파이썬에서는 추상 기반 클래스가 포트이거나, 없으면 어댑터들이 맞추는 덕 타입이 포트다(2장).

## 절별 요약
- 서론: 큰 진흙 공(big ball of mud)은 소프트웨어의 자연 상태라고 보고, 캡슐화와 추상, 계층, 의존 역전으로 맞선다. 책의 목표를 도메인 모델을 바꾸기 쉽고 저수준 관심사에서 자유롭게 두는 것으로 적는다.
- 2장 예제: `AbstractRepository`가 포트, `SqlAlchemyRepository`와 `FakeRepository`가 어댑터다.
- 2장 가짜 저장소: 집합(set)을 감싼 것이라 메서드가 모두 한 줄이다. "if it's hard to fake, the abstraction is probably too complicated."라며 가짜를 만들어 보는 것을 설계 점검으로 쓴다.
- 2장 득실 표: 장점은 영속 저장과 도메인 사이의 단순한 인터페이스, 시험용 가짜와 저장 기술 교체가 쉬움, 영속을 생각하기 전에 도메인부터 쓸 수 있음, 단순한 스키마. 단점은 "An ORM already buys you some decoupling.", 손으로 쓰는 ORM 매핑의 추가 작업, "Any extra layer of indirection always increases maintenance costs".

## 내 생각
- 실무자가 쓴 책이다. 효과를 잰 연구는 아니다. 단점을 표로 함께 적은 점은 쓸 만하다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처). 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
