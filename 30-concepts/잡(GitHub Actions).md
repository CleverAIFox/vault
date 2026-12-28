---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["잡", "job"]
en_label: job
definition: 워크플로 안에서 같은 러너에서 실행되는 스텝들의 묶음. 기본으로 잡끼리는 의존이 없어 함께(병렬로) 돌고, 다른 잡에 의존하면 그 잡이 끝날 때까지 기다린다.
broader_partitive: ["[[워크플로(GitHub Actions)]]"]
related: ["[[러너(GitHub Actions)]]", "[[배포 환경(GitHub Actions)]]"]
derives_from: ["[[GitHub Actions 이해하기(GitHub)]]"]
---
# 잡(GitHub Actions)

> 한 줄 요약: 한 러너에서 차례로 도는 스텝 묶음이다.

## 정의
- 워크플로 안에서 같은 러너에서 실행되는 스텝들의 묶음. 기본으로 잡끼리는 의존이 없어 함께(병렬로) 돌고, 다른 잡에 의존하면 그 잡이 끝날 때까지 기다린다. [[GitHub Actions 이해하기(GitHub)]]의 「Jobs」 항목을 우리말로 옮겼다.

## 관계
- 상위(부분): [[워크플로(GitHub Actions)]]. 자료: 워크플로를 잡을 하나 이상 실행하는 과정으로, 잡을 워크플로 안의 스텝 묶음으로 정의한다
- 하위(부분): [[스텝(GitHub Actions)]]. 자료: 스텝을 잡 안에서 실행되는 스크립트나 액션 하나로 정의한다
- 관련: [[러너(GitHub Actions)]]. 자료: 러너 하나가 한 번에 잡 하나를 돌린다고 정의한다
- 관련: [[배포 환경(GitHub Actions)]]. 자료: 문서가 워크플로의 잡마다 환경 하나를 참조할 수 있고, 보호 규칙을 통과해야 잡이 러너로 간다고 쓴다.

## 키워드 출처
- vault#36 교안 키워드 `workflow-job`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
