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
url: https://alistair.cockburn.us/hexagonal-architecture/
creator: ["Alistair Cockburn"]
claim: 애플리케이션 안쪽(업무 논리)과 바깥(화면, 시험, 데이터베이스)을 포트와 어댑터로 나누면, 사용자·프로그램·자동 시험이 똑같이 애플리케이션을 몰 수 있고 실행 장치와 데이터베이스 없이 따로 개발·시험할 수 있다.
checked: 2026-12-26
---
# 육각형 아키텍처(Cockburn)

> 한 줄 요약: 업무 논리를 바깥 기술과 엮지 않고, 목적별 포트와 기술별 어댑터로만 바깥과 대화하게 하는 구조 패턴이다. 다른 이름은 포트와 어댑터다.

## 출처
- 저자·기관: Alistair Cockburn, 「The Hexagonal (Ports & Adapters) Architecture」, HaT Technical Report 2005.02
- 판: 페이지에 "Date: 2005-09-04 (v 0.9 to be updated after reader comments)"로 적혀 있다. 바닥글은 "Copyright ©Alistair Cockburn 2022"다. 이후 고친 날짜는 따로 없다.
- 읽은 곳: 저자 누리집 https://alistair.cockburn.us/hexagonal-architecture/ (저자가 직접 올린 글, 2026-12-26). 쪽 번호가 없어 절 이름으로 적는다.
- 읽은 범위: Intent, Motivation, Nature of the Solution, Application Notes(The Left-Right Asymmetry, Use Cases And The Application Boundary, How Many Ports?), Known Uses의 시험 관련 문장. Sample Code와 Related Patterns는 제목만 보았다.

## 핵심
1. 의도: "Allow an application to equally be driven by users, programs, automated test or batch scripts, and to be developed and tested in isolation from its eventual run-time devices and databases."(Intent)
2. 문제의 원인은 하나다. 사용자 쪽과 서버 쪽 문제 모두 "the entanglement between the business logic and the interaction with external entities"에서 온다. 나눌 것은 왼쪽·오른쪽이 아니라 안쪽·바깥쪽이고, 안쪽 코드가 바깥으로 새어 나가면 안 된다(Nature of the Solution).
3. 포트는 목적 있는 대화 단위이고 API 꼴이다. 바깥 장치마다 어댑터가 있어 API 정의와 그 장치의 신호를 서로 바꾼다(Nature of the Solution).

## 절별 요약
- Intent: 바깥에서 온 사건은 기술별 어댑터가 프로시저 호출이나 메시지로 바꿔 애플리케이션에 넘긴다. 애플리케이션은 입력 장치가 무엇인지 모른다. 내보낼 때도 포트를 거쳐 어댑터로 보낸다.
- Nature of the Solution: 육각형 모양은 안팎의 비대칭과 포트들이 비슷하다는 점을 보이려는 것이고, 한 줄로 쌓은 계층 그림에서 벗어나려는 것이다.
- The Left-Right Asymmetry: 애플리케이션을 모는 쪽이 일차 행위자(primary actor), 애플리케이션이 모는 쪽이 이차 행위자(secondary actor)다. 어댑터를 "driving"과 "driven"으로 부를 수도 있다고 적는다. 일차 쪽 시험 어댑터로는 FIT를 든다.
- Use Cases And The Application Boundary: 유스케이스에 포트 바깥 기술을 자세히 적는 것이 흔한 실수이고, 유스케이스는 애플리케이션 경계에서 써야 한다.
- How Many Ports?: 포트를 무엇으로 볼지는 "largely a matter of taste"다. 유스케이스마다 하나씩 두면 수백 개, 일차·이차를 모두 합치면 둘이 된다. 저자는 "two, three or four ports"를 고르는 편이라고 적는다.
- Known Uses: 시험 어댑터와 모의 어댑터를 끼워 애플리케이션을 완전히 따로 실행할 수 있게 하자, 독립된 자동 시험 스크립트로 회귀 시험을 할 수 있게 되었다는 사례를 든다.

## 내 생각
- 이 글은 실무자의 기술 보고서이고 동료 심사를 거친 연구가 아니다. 효과를 잰 수치는 없다.
- 포트 수를 "취향"이라고 적으므로, 경계를 어디에 둘지는 이 글로 정할 수 없다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처). 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
