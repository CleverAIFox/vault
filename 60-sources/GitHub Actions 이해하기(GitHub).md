---
type: source
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.github.com/en/actions/get-started/understand-github-actions
creator: ["GitHub"]
claim: GitHub Actions는 워크플로, 이벤트, 잡, 액션, 러너로 이뤄진다. 워크플로는 잡을 하나 이상 돌리는 자동 과정이고, 잡은 같은 러너에서 실행되는 스텝의 묶음이며, 수동 실행은 workflow_dispatch 이벤트로 켠다.
checked: 2026-12-28
---
# GitHub Actions 이해하기(GitHub)

> 한 줄 요약: GitHub Actions의 구성 요소(워크플로, 이벤트, 잡, 액션, 러너, 스텝)를 정의하는 공식 문서.

## 출처
- GitHub Docs, 「Understanding GitHub Actions」. 수동 실행은 같은 문서 모음의 「Events that trigger workflows」 쪽 `workflow_dispatch` 절(https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows).
- 읽은 곳: 위 두 쪽(2026-12-28, 보조 에이전트가 읽고 보고)

## 핵심
1. Workflows: 잡을 하나 이상 실행하는, 설정할 수 있는 자동 과정.
2. Events: 저장소에서 일어나 워크플로 실행을 일으키는 특정 활동.
3. workflow_dispatch: 워크플로를 손으로 실행할 수 있게 하는 이벤트. 이 이벤트를 설정해야 손으로 실행할 수 있고, 워크플로 파일이 기본 브랜치에 있으면 GitHub 화면에 실행 단추가 생긴다.
4. Jobs: 워크플로 안에서 같은 러너에서 실행되는 스텝들의 묶음. 기본으로 잡끼리는 의존이 없어 함께(병렬로) 돌고, 다른 잡에 의존하면 그 잡이 끝날 때까지 기다린다.
5. Jobs (steps): 잡 안에서 실행되는 셸 스크립트나 액션 하나. 스텝은 기본으로 순서대로 실행되고, 같은 러너에서 돌므로 앞 스텝의 데이터를 뒤 스텝에 넘길 수 있다.
6. Actions: 워크플로 안에서 정해진 일을 하는, 미리 정의해 다시 쓸 수 있는 잡이나 코드의 묶음. 워크플로 파일에 되풀이해 쓰는 코드를 줄인다.
7. Runners: 워크플로가 실행될 때 그것을 돌리는 서버. 러너 하나는 한 번에 잡 하나를 돌린다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[워크플로(GitHub Actions)]], [[이벤트(GitHub Actions)]], [[수동 실행 트리거]], [[잡(GitHub Actions)]], [[스텝(GitHub Actions)]], [[액션(GitHub Actions)]], [[러너(GitHub Actions)]]
