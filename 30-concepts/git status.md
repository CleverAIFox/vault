---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "git status"
definition: "작업 트리의 상태를 보여 주는 Git 명령이다. 인덱스와 현재 HEAD 커밋이 다른 경로, 작업 트리와 인덱스가 다른 경로, 작업 트리에서 Git이 추적하지 않는(gitignore로 무시되지도 않는) 경로를 표시한다."
broader_instantial: ["[[명령]]"]
prerequisites: ["[[작업 트리]]", "[[스테이징 영역]]"]
related: ["[[gitignore 파일]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# git status

> 한 줄 요약: 무엇이 스테이징됐고 무엇이 바뀌었거나 추적되지 않는지 보여 주는 Git 명령.

## 정의
- 작업 트리의 상태를 보여 주는 Git 명령이다. 인덱스와 현재 HEAD 커밋이 다른 경로, 작업 트리와 인덱스가 다른 경로, 작업 트리에서 Git이 추적하지 않는(gitignore로 무시되지도 않는) 경로를 표시한다. [[Git 참조 설명서(Git)]]의 「git-status NAME, DESCRIPTION」 항목을 우리말로 옮겼다(https://git-scm.com/docs/git-status#_description).

## 관계
- 먼저 알 것: [[스테이징 영역]]. 자료: DESCRIPTION이 인덱스 파일과의 차이를 표시한다고 쓴다.
- 먼저 알 것: [[작업 트리]]. 자료: NAME 줄이 "Show the working tree status"이다.
- 관련: [[gitignore 파일]]. 자료: DESCRIPTION이 gitignore로 무시된 경로는 표시하지 않는다고 쓴다.
- 상위(사례): [[명령]]. 정의 견줌: 정의가 「…Git 명령이다」로 끝나며, 이름 붙은 명령 하나라 명령의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `git-status`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
