---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "git clone"
definition: "저장소를 새로 만든 디렉터리에 복제하는 Git 명령이다. 복제한 저장소의 브랜치마다 원격 추적 브랜치를 만들고, 복제한 저장소의 현재 활성 브랜치에서 갈라진 첫 브랜치를 만들어 체크아웃한다."
broader_instantial: ["[[명령]]"]
prerequisites: ["[[저장소(Git)]]"]
related: ["[[원격 저장소]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# git clone

> 한 줄 요약: 다른 곳의 Git 저장소를 새 디렉터리로 통째로 복제하는 명령.

## 정의
- 저장소를 새로 만든 디렉터리에 복제하는 Git 명령이다. 복제한 저장소의 브랜치마다 원격 추적 브랜치를 만들고, 복제한 저장소의 현재 활성 브랜치에서 갈라진 첫 브랜치를 만들어 체크아웃한다. [[Git 참조 설명서(Git)]]의 「git-clone NAME, DESCRIPTION」 항목을 우리말로 옮겼다(https://git-scm.com/docs/git-clone#_description).

## 관계
- 먼저 알 것: [[저장소(Git)]]. 자료: NAME 줄이 "Clone a repository into a new directory"이다.
- 관련: [[원격 저장소]]. 정의 견줌: 복제한 원본 저장소가 복제본에게는 원격 저장소가 되며, 원격 추적 브랜치가 그 브랜치들을 따라간다.
- 상위(사례): [[명령]]. 정의 견줌: 정의가 「…Git 명령이다」로 끝나며, 이름 붙은 명령 하나라 명령의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `git-clone`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
