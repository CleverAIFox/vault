---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: [".gitignore", "gitignore"]
en_label: "gitignore"
definition: "Git이 무시해야 할, 일부러 추적하지 않는 파일을 지정하는 파일이다. 줄마다 패턴 하나를 적으며, 이미 Git이 추적하는 파일에는 영향을 주지 않는다."
broader_generic: ["[[파일]]"]
related: ["[[git status]]", "[[파일 상태(Git)]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# gitignore 파일

> 한 줄 요약: Git이 추적하지 않고 무시할 파일을 패턴으로 적어 두는 파일.

## 정의
- Git이 무시해야 할, 일부러 추적하지 않는 파일을 지정하는 파일이다. 줄마다 패턴 하나를 적으며, 이미 Git이 추적하는 파일에는 영향을 주지 않는다. [[Git 참조 설명서(Git)]]의 「gitignore DESCRIPTION」 항목을 우리말로 옮겼다(https://git-scm.com/docs/gitignore#_description).

## 관계
- 관련: [[git status]]. 자료: DESCRIPTION이 gitignore로 무시된 경로는 표시하지 않는다고 쓴다.
- 관련: [[파일 상태(Git)]]. 정의 견줌: gitignore가 지정하는 대상은 추적되지 않는 파일이며, 이미 추적되는 파일에는 효과가 없다.
- 상위(종류): [[파일]]. 정의 견줌: 정의가 「…지정하는 파일이다」로 끝나 상위어가 파일이다.

## 키워드 출처
- vault#36 교안 키워드 `gitignore`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
