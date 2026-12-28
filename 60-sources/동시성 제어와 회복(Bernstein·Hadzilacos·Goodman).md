---
type: source
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: peer-reviewed
url: https://www.microsoft.com/en-us/research/people/philbe/book/
creator: ["Philip A. Bernstein", "Vassos Hadzilacos", "Nathan Goodman"]
claim: "동시성 제어는 공유 데이터에 병렬로 접근해 간섭할 수 있는 프로세스들의 동작을 조율하는 활동이며, 그 목표는 트랜잭션의 원자적 실행이다."
checked: 2026-12-28
---
# 동시성 제어와 회복(Bernstein·Hadzilacos·Goodman)

> 한 줄 요약: 동시성 제어는 공유 데이터에 병렬로 접근해 간섭할 수 있는 프로세스들의 동작을 조율하는 활동이며, 그 목표는 트랜잭션의 원자적 실행이다.

## 출처
- Concurrency Control and Recovery in Database Systems, Addison-Wesley, 1987 (저자 공개판)
- 읽은 곳: https://www.microsoft.com/en-us/research/wp-content/uploads/2016/05/chapter1.pdf 1.1절 (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Chapter 1 The Problem, 1.1 Transactions(https://www.microsoft.com/en-us/research/wp-content/uploads/2016/05/chapter1.pdf): 병렬로 작동하며 공유 데이터에 접근해 서로 간섭할 수 있는 프로세스들의 동작을 조율하는 활동이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[동시성 제어]]
