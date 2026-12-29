---
type: concept
created: 2026-12-29
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["undo(Git)", "변경 되돌리기(Git)", "Undoing Things"]
en_label: "undoing things (Git)"
definition: "Git에서 이미 한 변경을 취소하는 일이다. 되돌리기 가운데 일부는 다시 되돌릴 수 없다."
scope_note: "2.4절의 세 경우(커밋 고치기 --amend, 스테이징 취소, 수정 취소)를 대상으로 한다. 절의 다음 문장이 「This is one of the few areas in Git where you may lose some work if you do it wrong.」라고 적는다. Git 2.23.0부터는 많은 되돌리기에 git reset 대신 git restore를 쓴다(같은 절 「Undoing things with git restore」)."
broader_generic: ["[[프로세스]]"]
related: ["[[git reset]]", "[[스테이징 영역]]"]
derives_from: ["[[Pro Git 2판(Chacon·Straub)]]"]
---
# 되돌리기(Git)

> 한 줄 요약: Git에서 이미 한 변경을 취소하는 일이다.

## 정의
- Git에서 이미 한 변경을 취소하는 일이다. 되돌리기 가운데 일부는 다시 되돌릴 수 없다. [[Pro Git 2판(Chacon·Straub)]]의 「2.4 Git Basics - Undoing Things」 설명에서 정리함(https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things#_undoing).

## 헷갈리는 것·비교
- 2.4절의 세 경우(커밋 고치기 --amend, 스테이징 취소, 수정 취소)를 대상으로 한다. 절의 다음 문장이 「This is one of the few areas in Git where you may lose some work if you do it wrong.」라고 적는다. Git 2.23.0부터는 많은 되돌리기에 git reset 대신 git restore를 쓴다(같은 절 「Undoing things with git restore」).
- git revert는 2.4절이 다루지 않는다.

## 관계
- 상위(종류): [[프로세스]]. 정의 견줌: 정의가 「…취소하는 일이다」로 끝나, 뼈대가 「~하는 일」로 정의된 노트를 모으는 프로세스를 상위어로 둔다.
- 관련: [[git reset]]. 자료: 2.4절이 git restore를 많은 되돌리기에서 git reset을 대신하는 명령이라 적고, 스테이징 취소에 git reset HEAD를 쓴다.
- 관련: [[스테이징 영역]]. 자료: 2.4절이 스테이징 영역과 작업 디렉터리의 변경을 되돌리는 법을 다룬다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `undo-change`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
