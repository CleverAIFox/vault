---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["GitHub Actions 워크플로", "workflow"]
en_label: "workflow"
definition: "잡을 하나 이상 실행하는, 설정할 수 있는 자동 과정."
broader_generic: ["[[프로세스]]"]
related: ["[[이벤트(GitHub Actions)]]", "[[CI·CD]]"]
derives_from: ["[[GitHub Actions 이해하기(GitHub)]]"]
---
# 워크플로(GitHub Actions)

> 한 줄 요약: 저장소에서 이벤트가 오면 잡들을 돌리는 자동 과정이다.

## 정의
- 잡을 하나 이상 실행하는, 설정할 수 있는 자동 과정. [[GitHub Actions 이해하기(GitHub)]]의 「Workflows」 항목을 우리말로 옮겼다.

## 관계
- 하위(부분): [[워크플로 환경 변수]]. 자료: Variables 문서가 한 워크플로에서 쓸 환경 변수는 워크플로 파일의 env 키로 정의한다고 쓴다.
- 하위(부분): [[잡(GitHub Actions)]]. 자료: 워크플로를 잡을 하나 이상 실행하는 과정으로, 잡을 워크플로 안의 스텝 묶음으로 정의한다
- 이것을 먼저 알아야 하는 것: [[시크릿(GitHub Actions)]]. 자료: 문서가 시크릿을 "variables that you create to use in GitHub Actions workflows"라고 정의한다.
- 관련: [[CI·CD]]. 정의 견줌: 워크플로는 설정할 수 있는 자동 과정이고, CI·CD의 자동 빌드·시험을 돌리는 데 쓴다. GitHub 문서의 CI/CD 표현은 이번에 확인하지 않아 정의 견줌으로 둔다
- 관련: [[이벤트(GitHub Actions)]]. 자료: 트리거(event)를 워크플로 실행을 일으키는 활동으로 정의한다
- 상위(종류): [[프로세스]]. 정의 견줌: 정의가 「설정할 수 있는 자동 과정」이다.

## 키워드 출처
- vault#36 교안 키워드 `workflow`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
