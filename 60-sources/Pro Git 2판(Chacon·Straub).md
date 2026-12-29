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
- 읽은 곳(더함): https://git-scm.com/book/en/v2/Git-Basics-Tagging 의 2.6절 Tagging(Listing Your Tags, Creating Tags, Annotated Tags, Lightweight Tags, Sharing Tags, Deleting Tags), 2026-12-29

## 핵심
1. 3.2 Basic Merge Conflicts(https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging#_basic_merge_conflicts): 병합하는 두 브랜치에서 같은 파일의 같은 부분을 서로 다르게 바꾸어 Git이 깨끗하게 병합하지 못하는 상황이다. 이때 Git은 병합 커밋을 자동으로 만들지 않고, 사람이 충돌을 해결할 때까지 병합을 멈춘다.
2. 2.2 Recording Changes to the Repository; 1.3 The Three States(https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository#_recording_changes_to_the_repository): 작업 디렉터리의 파일이 Git에 대해 놓이는 상태이다. 파일은 추적됨과 추적 안 됨 가운데 하나이고, 추적되는 파일(마지막 스냅샷에 있었거나 새로 스테이징된 파일)은 다시 수정 안 됨, 수정됨, 스테이징됨 가운데 하나이다. 마지막 스냅샷에도 스테이징 영역에도 없는 파일은 추적되지 않는 파일이다.
3. 1.3 Snapshots, Not Differences(https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F#_snapshots_not_differences): 커밋할 때, 곧 프로젝트 상태를 저장할 때 Git이 그 순간 모든 파일의 모습을 찍어 저장한 것이다. 바뀌지 않은 파일은 다시 저장하지 않고 이미 저장한 같은 파일에 대한 링크만 둔다.
4. 1.1 About Version Control(https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control#_about_version_control): 파일이나 파일 묶음의 변경을 시간에 따라 기록해, 나중에 특정 버전을 다시 불러올 수 있게 하는 시스템이다.
5. 2.4 Git Basics - Undoing Things(https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things#_undoing): Git에서 이미 한 변경을 취소하는 일이다. 되돌리기 가운데 일부는 다시 되돌릴 수 없다.
6. 2.6 Tagging(https://git-scm.com/book/en/v2/Git-Basics-Tagging#_git_tagging): Git은 저장소 이력의 특정 지점을 중요하다고 표시하는 태그 기능이 있고, 보통 릴리스 지점(v1.0, v2.0 등)을 표시하는 데 쓴다.
7. 2.6 Creating Tags(https://git-scm.com/book/en/v2/Git-Basics-Tagging#_creating_tags): Git 태그는 경량 태그와 주석 태그 두 가지다. 경량 태그는 바뀌지 않는 브랜치와 아주 비슷하며 특정 커밋을 가리키는 포인터일 뿐이다(Lightweight Tags 절: 커밋 체크섬을 파일에 저장한 것이고 다른 정보는 없다). 주석 태그는 Git 데이터베이스에 온전한 객체로 저장되며, 체크섬이 있고, 태그한 사람의 이름·메일·날짜와 태그 메시지를 담고, GPG로 서명하고 검증할 수 있다. 보통 주석 태그를 만들기를 권하고, 임시 태그이거나 다른 정보를 남기고 싶지 않으면 경량 태그를 쓴다.
8. 2.6 Sharing Tags(https://git-scm.com/book/en/v2/Git-Basics-Tagging#_sharing_tags): git push는 기본으로 태그를 원격 서버로 보내지 않는다. git push origin <tagname>이나 git push origin --tags로 따로 보내야 한다. --follow-tags는 주석 태그만 보낸다.
9. 2.6 Deleting Tags(https://git-scm.com/book/en/v2/Git-Basics-Tagging#_deleting_tags): git tag -d <tagname>은 로컬 태그만 지우고 원격 서버의 태그는 지우지 않는다. 원격 태그는 git push <remote> :refs/tags/<tagname>이나 git push origin --delete <tagname>으로 지운다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[병합 충돌]], [[파일 상태(Git)]], [[스냅샷(Git)]], [[버전 관리]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[되돌리기(Git)]]
- 경량 태그와 주석 태그의 설명 근거(2.6절). 정의는 [[Git 참조 설명서(Git)]]의 git-tag를 먼저 쓴다.
- 릴리스 태그 규칙(aind·ptah 릴리스)의 배경: 태그는 보통 릴리스 지점을 표시하고, 태그는 로컬과 원격에서 지울 수 있다.
