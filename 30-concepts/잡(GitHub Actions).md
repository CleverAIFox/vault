---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["잡", "job"]
en_label: job
definition: 워크플로 안에서 같은 러너에서 실행되는 스텝들의 묶음. 기본으로 잡끼리는 의존이 없어 함께(병렬로) 돌고, 다른 잡에 의존하면 그 잡이 끝날 때까지 기다린다.
broader_generic: ["[[워크플로(GitHub Actions)]]"]
related: ["[[스텝(GitHub Actions)]]", "[[러너(GitHub Actions)]]"]
derives_from: ["[[GitHub Actions 이해하기(GitHub)]]"]
---
# 잡(GitHub Actions)

> 한 줄 요약: 한 러너에서 차례로 도는 스텝 묶음이다.

## 정의
- 워크플로 안에서 같은 러너에서 실행되는 스텝들의 묶음. 기본으로 잡끼리는 의존이 없어 함께(병렬로) 돌고, 다른 잡에 의존하면 그 잡이 끝날 때까지 기다린다. [[GitHub Actions 이해하기(GitHub)]]의 「Jobs」 항목을 우리말로 옮겼다.

## 관련
- [[워크플로(GitHub Actions)]]
- [[스텝(GitHub Actions)]]
- [[러너(GitHub Actions)]]

## 키워드 출처
- vault#36 교안 키워드 `workflow-job`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
