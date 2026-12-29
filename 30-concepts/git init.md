---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "git init"
definition: "빈 Git 저장소를 만들거나 이미 있는 저장소를 다시 초기화하는 Git 명령이다. 만드는 저장소는 objects, refs/heads, refs/tags 하위 디렉터리와 템플릿 파일을 담은 .git 디렉터리이다."
scope_note: "이미 있는 저장소에서 다시 실행해도 있는 것을 덮어쓰지 않는다."
broader_instantial: ["[[명령]]"]
prerequisites: ["[[저장소(Git)]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# git init

> 한 줄 요약: 현재 디렉터리에 빈 Git 저장소(.git)를 만드는 명령.

## 정의
- 빈 Git 저장소를 만들거나 이미 있는 저장소를 다시 초기화하는 Git 명령이다. 만드는 저장소는 objects, refs/heads, refs/tags 하위 디렉터리와 템플릿 파일을 담은 .git 디렉터리이다. [[Git 참조 설명서(Git)]]의 「git-init NAME, DESCRIPTION」 항목을 우리말로 옮겼다(https://git-scm.com/docs/git-init#_description).

## 헷갈리는 것·비교
- 이미 있는 저장소에서 다시 실행해도 있는 것을 덮어쓰지 않는다.

## 관계
- 먼저 알 것: [[저장소(Git)]]. 자료: NAME 줄이 "Create an empty Git repository"이다.
- 상위(사례): [[명령]]. 정의 견줌: 정의가 「…Git 명령이다」로 끝나며, 이름 붙은 명령 하나라 명령의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `git-init`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
