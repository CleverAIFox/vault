---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "git reset"
definition: "HEAD나 인덱스를 알려진 상태로 맞추는 Git 명령이다. 커밋을 주면 HEAD가 가리키는 커밋을 바꾸어 커밋, 병합, 리베이스, 풀 같은 작업을 되돌릴 수 있게 하고, 파일이나 디렉터리를 주면 그 파일들의 스테이징된 판을 고친다."
scope_note: "모드(--soft, --mixed, --hard 등)에 따라 작업 디렉터리와 인덱스도 함께 바꾼다. 기본 모드는 --mixed이다."
broader_instantial: ["[[명령]]"]
prerequisites: ["[[HEAD]]", "[[스테이징 영역]]"]
related: ["[[되돌리기(Git)]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# git reset

> 한 줄 요약: HEAD나 스테이징 영역을 정한 상태로 되돌리는 Git 명령.

## 정의
- HEAD나 인덱스를 알려진 상태로 맞추는 Git 명령이다. 커밋을 주면 HEAD가 가리키는 커밋을 바꾸어 커밋, 병합, 리베이스, 풀 같은 작업을 되돌릴 수 있게 하고, 파일이나 디렉터리를 주면 그 파일들의 스테이징된 판을 고친다. [[Git 참조 설명서(Git)]]의 「git-reset NAME, DESCRIPTION」 항목을 우리말로 옮겼다(https://git-scm.com/docs/git-reset#_description).

## 헷갈리는 것·비교
- 모드(--soft, --mixed, --hard 등)에 따라 작업 디렉터리와 인덱스도 함께 바꾼다. 기본 모드는 --mixed이다.

## 관계
- 먼저 알 것: [[HEAD]]. 자료: 설명서 NAME 줄이 "Set HEAD or the index to a known state"라고 HEAD를 써서 정의한다.
- 먼저 알 것: [[스테이징 영역]]. 자료: 같은 줄이 인덱스(스테이징 영역)를 대상으로 든다.
- 상위(사례): [[명령]]. 정의 견줌: 정의가 「…Git 명령이다」로 끝나며, 이름 붙은 명령 하나라 명령의 사례다.
- 관련: [[되돌리기(Git)]]. 자료: 2.4절이 git restore를 많은 되돌리기에서 git reset을 대신하는 명령이라 적고, 스테이징 취소에 git reset HEAD를 쓴다.

## 키워드 출처
- vault#36 교안 키워드 `git-reset`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
