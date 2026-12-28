---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["스텝", "step"]
en_label: step
definition: 잡 안에서 실행되는 셸 스크립트나 액션 하나. 스텝은 기본으로 순서대로 실행되고, 같은 러너에서 돌므로 앞 스텝의 데이터를 뒤 스텝에 넘길 수 있다.
broader_partitive: ["[[잡(GitHub Actions)]]"]
related: ["[[액션(GitHub Actions)]]"]
derives_from: ["[[GitHub Actions 이해하기(GitHub)]]"]
---
# 스텝(GitHub Actions)

> 한 줄 요약: 잡 안의 명령 하나 또는 액션 하나다.

## 정의
- 잡 안에서 실행되는 셸 스크립트나 액션 하나. 스텝은 기본으로 순서대로 실행되고, 같은 러너에서 돌므로 앞 스텝의 데이터를 뒤 스텝에 넘길 수 있다. [[GitHub Actions 이해하기(GitHub)]]의 「Jobs (steps)」 항목을 우리말로 옮겼다.

## 관계
- 상위(부분): [[잡(GitHub Actions)]]. 자료: 스텝을 잡 안에서 실행되는 스크립트나 액션 하나로 정의한다
- 하위(부분): [[스텝 출력]]. 자료: 문서가 "a step's output parameter"라고 쓴다.
- 관련: [[액션(GitHub Actions)]]. 자료: 스텝 정의가 스텝은 셸 스크립트나 액션이라고 말한다

## 키워드 출처
- vault#36 교안 키워드 `workflow-step`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
