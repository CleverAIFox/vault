---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: HEAD
definition: 현재 브랜치. 작업 트리는 보통 HEAD가 가리키는 트리의 상태에서 나온다. HEAD는 저장소의 헤드 가운데 하나를 가리키는 참조이며, 분리된 HEAD(detached HEAD)일 때는 임의의 커밋을 바로 가리킨다.
scope_note: HTTP의 HEAD 메서드와는 다른 말이다.
broader_partitive: ["[[저장소(Git)]]"]
prerequisites: ["[[브랜치]]"]
related: ["[[작업 트리]]"]
derives_from: ["[[Git 용어집(Git)]]"]
---
# HEAD

> 한 줄 요약: 지금 내가 서 있는 브랜치(또는 커밋)를 가리키는 참조다.

## 정의
- 현재 브랜치. 작업 트리는 보통 HEAD가 가리키는 트리의 상태에서 나온다. HEAD는 저장소의 헤드 가운데 하나를 가리키는 참조이며, 분리된 HEAD(detached HEAD)일 때는 임의의 커밋을 바로 가리킨다. [[Git 용어집(Git)]]의 「HEAD」 항목을 우리말로 옮겼다.

## 헷갈리는 것·비교
- HTTP의 HEAD 메서드와는 다른 말이다.

## 관계
- 상위(부분): [[저장소(Git)]]. 정의 견줌: HEAD는 참조이고 저장소 정의가 참조를 담는다
- 먼저 알 것: [[브랜치]]. 자료: HEAD를 「현재 브랜치」로 정의한다
- 이것을 먼저 알아야 하는 것: [[git reset]]. 자료: 설명서 NAME 줄이 "Set HEAD or the index to a known state"라고 HEAD를 써서 정의한다.
- 관련: [[작업 트리]]. 자료: 작업 트리는 보통 HEAD가 가리키는 트리에서 나온다고 두 정의가 함께 말한다

## 키워드 출처
- vault#36 교안 키워드 `head`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
