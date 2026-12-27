---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://martinfowler.com/bliki/MonolithFirst.html
creator: ["Martin Fowler"]
claim: 성공한 마이크로서비스 사례는 거의 다 너무 커진 모놀리스를 쪼갠 것이고, 처음부터 마이크로서비스로 만든 시스템은 심각한 문제에 빠졌다. 그래서 새 프로젝트는 모놀리스로 시작하라는 견해다. 다만 저자도 증거가 아직 적다고 적는다.
checked: 2026-12-26
---
# 모놀리스 먼저(Fowler)

> 한 줄 요약: 처음에는 서비스 경계를 알기 어렵고 마이크로서비스는 비용이 들므로, 모놀리스로 시작해 경계가 보이면 나누라는 견해 글이다.

## 출처
- 저자·기관: Martin Fowler, bliki 「MonolithFirst」
- 날짜: 2015-06-03(페이지에 "3 June 2015")
- 읽은 곳: https://martinfowler.com/bliki/MonolithFirst.html (저자 누리집, 2026-12-26). 글 전체를 읽었다. 쪽·절 번호가 없다.

## 핵심
1. 관찰: "Almost all the successful microservice stories have started with a monolith that got too big and was broken up." 처음부터 마이크로서비스로 만든 시스템은 대부분 심각한 문제에 빠졌다고 들었다고 적는다.
2. 이유 둘: 소프트웨어가 쓸모 있을지 모르는 초기에는 마이크로서비스의 비용(premium)이 짐이다. 그리고 서비스 사이의 리팩터링은 모놀리스 안보다 훨씬 어렵고, 경험 많은 설계자도 처음부터 경계를 맞히기 어렵다.
3. 이 견해가 "by no means unanimous"하다고 스스로 적는다. 반대 쪽은 처음부터 마이크로서비스로 하면 그 개발 리듬에 익숙해지고 팀을 키우기 쉽다고 본다. 저자는 증거가 아직 적어 누구의 조언이든 잠정적이라고 맺는다.

## 절별 요약
- 나누는 방법 넷: 모놀리스를 API 경계와 데이터 저장에서 모듈화해 조심스럽게 설계하기(저자는 성공 사례를 많이 듣지 못했다고 적는다), 가장자리부터 서비스를 떼어 내기, 버릴 모놀리스로 만들기(sacrificial architecture), 굵은 서비스 몇 개로 시작해 경계가 안정되면 잘게 나누기.
- 아무 시스템이나 마이크로서비스로 쪼갤 수 있다고 가정하면 안 된다. 모듈 사이 의존이 너무 많은 시스템이 많다.

## 내 생각
- 사례를 모은 연구가 아니라 저자가 들은 이야기에 기댄 견해다. 수치가 없다.
