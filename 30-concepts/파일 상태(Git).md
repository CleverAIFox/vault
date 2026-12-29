---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Git 파일 상태", "file status"]
en_label: "file status"
definition: "작업 디렉터리의 파일이 Git에 대해 놓이는 상태이다. 파일은 추적됨과 추적 안 됨 가운데 하나이고, 추적되는 파일(마지막 스냅샷에 있었거나 새로 스테이징된 파일)은 다시 수정 안 됨, 수정됨, 스테이징됨 가운데 하나이다. 마지막 스냅샷에도 스테이징 영역에도 없는 파일은 추적되지 않는 파일이다."
scope_note: "Pro Git 1.3절은 파일이 놓일 수 있는 세 주요 상태를 수정됨(modified), 스테이징됨(staged), 커밋됨(committed)으로도 설명한다."
broader_generic: ["[[상태]]"]
prerequisites: ["[[스냅샷(Git)]]", "[[스테이징 영역]]", "[[작업 트리]]"]
related: ["[[gitignore 파일]]"]
derives_from: ["[[Pro Git 2판(Chacon·Straub)]]"]
---
# 파일 상태(Git)

> 한 줄 요약: 파일이 Git에서 추적·수정·스테이징 가운데 어느 상태인지의 구분.

## 정의
- 작업 디렉터리의 파일이 Git에 대해 놓이는 상태이다. 파일은 추적됨과 추적 안 됨 가운데 하나이고, 추적되는 파일(마지막 스냅샷에 있었거나 새로 스테이징된 파일)은 다시 수정 안 됨, 수정됨, 스테이징됨 가운데 하나이다. 마지막 스냅샷에도 스테이징 영역에도 없는 파일은 추적되지 않는 파일이다. [[Pro Git 2판(Chacon·Straub)]]의 「2.2 Recording Changes to the Repository; 1.3 The Three States」 항목을 우리말로 옮겼다(https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository#_recording_changes_to_the_repository).

## 헷갈리는 것·비교
- Pro Git 1.3절은 파일이 놓일 수 있는 세 주요 상태를 수정됨(modified), 스테이징됨(staged), 커밋됨(committed)으로도 설명한다.

## 관계
- 먼저 알 것: [[스냅샷(Git)]]. 자료: Pro Git이 추적 파일을 "files that were in the last snapshot"으로 정의한다.
- 먼저 알 것: [[스테이징 영역]]. 자료: 같은 문단이 스테이징 영역에 있는지로 상태를 가른다.
- 먼저 알 것: [[작업 트리]]. 자료: 같은 문단이 "each file in your working directory"의 상태라고 쓴다.
- 관련: [[gitignore 파일]]. 정의 견줌: gitignore가 지정하는 대상은 추적되지 않는 파일이며, 이미 추적되는 파일에는 효과가 없다.
- 상위(종류): [[상태]]. 정의 견줌: 정의가 「…Git에 대해 놓이는 상태이다」로 끝나 상위어가 상태다. 뼈대도 파일 상태(Git)를 상태 아래에 든다.

## 키워드 출처
- vault#36 교안 키워드 `file-status`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
