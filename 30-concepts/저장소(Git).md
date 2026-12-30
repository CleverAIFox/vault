---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Git 저장소"]
en_label: repository
definition: 참조(ref)들과, 그 참조에서 닿는 모든 객체를 담은 객체 데이터베이스를 함께 묶은 것.
scope_note: 컨테이너 레지스트리의 저장소(OCI 배포 명세의 repository)와는 다른 말이다.
no_broader: "정의(참조들과 객체 데이터베이스를 함께 묶은 것)가 상위어를 말하지 않는다. 데이터베이스나 데이터로 잇는 자료를 Git 용어집에서 찾지 못했다."
related: ["[[git config]]", "[[유예 기간(Git)]]"]
derives_from: ["[[Git 용어집(Git)]]"]
---
# 저장소(Git)

> 한 줄 요약: Git이 프로젝트의 모든 이력을 담아 두는 곳이다.

## 정의
- 참조(ref)들과, 그 참조에서 닿는 모든 객체를 담은 객체 데이터베이스를 함께 묶은 것. [[Git 용어집(Git)]]의 「repository」 항목을 우리말로 옮겼다.

## 헷갈리는 것·비교
- 컨테이너 레지스트리의 저장소(OCI 배포 명세의 repository)와는 다른 말이다.

## 관계
- 하위(종류): [[원격 저장소]]. 자료: Git 용어집이 원격 저장소를 같은 프로젝트를 추적하는 다른 곳의 「저장소」로 정의한다
- 하위(부분): [[HEAD]]. 정의 견줌: HEAD는 참조이고 저장소 정의가 참조를 담는다
- 하위(부분): [[브랜치]]. 정의 견줌: 브랜치의 이름은 참조이고 저장소 정의가 참조를 담는다
- 하위(부분): [[태그(Git)]]. 자료: Git 용어집이 태그를 refs/tags/ 아래의 참조로 정의하고, 참조는 저장소에 저장된다고 적는다(ref 항목).
- 하위(부분): [[커밋(Git)]]. 정의 견줌: 커밋은 객체이고, 저장소는 참조와 객체 데이터베이스를 묶은 것이라 커밋은 늘 어떤 저장소의 부분이다
- 이것을 먼저 알아야 하는 것: [[git clone]]. 자료: NAME 줄이 "Clone a repository into a new directory"이다.
- 이것을 먼저 알아야 하는 것: [[git init]]. 자료: NAME 줄이 "Create an empty Git repository"이다.
- 관련: [[git config]]. 자료: 설명서가 .git/config는 그 저장소의 설정을, $HOME/.gitconfig는 사용자별 설정을 저장한다고 쓴다.
- 상위 없음: 정의(참조들과 객체 데이터베이스를 함께 묶은 것)가 상위어를 말하지 않는다. 데이터베이스나 데이터로 잇는 자료를 Git 용어집에서 찾지 못했다.
- 관련: [[유예 기간(Git)]]. 자료: helps prevent corruption when git gc runs concurrently with another process writing to the repository

## 키워드 출처
- vault#36 교안 키워드 `git-repository`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
