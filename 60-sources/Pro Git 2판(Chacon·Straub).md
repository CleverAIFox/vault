---
type: source
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://git-scm.com/book/en/v2
creator: ["Scott Chacon", "Ben Straub"]
claim: "Pro Git은 버전 관리, 스냅샷, 파일 상태, 병합 충돌 같은 Git의 기본 개념을 설명한다."
checked: 2026-12-28
---
# Pro Git 2판(Chacon·Straub)

> 한 줄 요약: Pro Git은 버전 관리, 스냅샷, 파일 상태, 병합 충돌 같은 Git의 기본 개념을 설명한다.

## 출처
- 2nd Edition, Apress, git-scm.com 온라인판, CC BY-NC-SA 3.0
- 읽은 곳: https://git-scm.com/book/en/v2 의 1.1, 1.3, 2.2, 3.2절, 2026-12-28

## 핵심
1. 3.2 Basic Merge Conflicts(https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging#_basic_merge_conflicts): 병합하는 두 브랜치에서 같은 파일의 같은 부분을 서로 다르게 바꾸어 Git이 깨끗하게 병합하지 못하는 상황이다. 이때 Git은 병합 커밋을 자동으로 만들지 않고, 사람이 충돌을 해결할 때까지 병합을 멈춘다.
2. 2.2 Recording Changes to the Repository; 1.3 The Three States(https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository#_recording_changes_to_the_repository): 작업 디렉터리의 파일이 Git에 대해 놓이는 상태이다. 파일은 추적됨과 추적 안 됨 가운데 하나이고, 추적되는 파일(마지막 스냅샷에 있었거나 새로 스테이징된 파일)은 다시 수정 안 됨, 수정됨, 스테이징됨 가운데 하나이다. 마지막 스냅샷에도 스테이징 영역에도 없는 파일은 추적되지 않는 파일이다.
3. 1.3 Snapshots, Not Differences(https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F#_snapshots_not_differences): 커밋할 때, 곧 프로젝트 상태를 저장할 때 Git이 그 순간 모든 파일의 모습을 찍어 저장한 것이다. 바뀌지 않은 파일은 다시 저장하지 않고 이미 저장한 같은 파일에 대한 링크만 둔다.
4. 1.1 About Version Control(https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control#_about_version_control): 파일이나 파일 묶음의 변경을 시간에 따라 기록해, 나중에 특정 버전을 다시 불러올 수 있게 하는 시스템이다.
5. 2.4 Git Basics - Undoing Things(https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things#_undoing): Git에서 이미 한 변경을 취소하는 일이다. 되돌리기 가운데 일부는 다시 되돌릴 수 없다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[병합 충돌]], [[파일 상태(Git)]], [[스냅샷(Git)]], [[버전 관리]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[되돌리기(Git)]]
