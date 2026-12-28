---
type: source
created: 2026-12-28
area: ["construction", "operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.github.com/en/actions/concepts/workflows-and-actions/variables
creator: ["GitHub"]
claim: "GitHub Actions 변수는 민감하지 않은 설정 정보를 저장해 다시 쓰는 수단이며, 한 워크플로의 환경 변수는 env 키로 정의한다."
checked: 2026-12-28
---
# GitHub Actions 변수(GitHub)

> 한 줄 요약: GitHub Actions 변수는 민감하지 않은 설정 정보를 저장해 다시 쓰는 수단이며, 한 워크플로의 환경 변수는 env 키로 정의한다.

## 출처
- GitHub Docs 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.github.com/en/actions/concepts/workflows-and-actions/variables, https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#env, 2026-12-28

## 핵심
1. Variables; Workflow syntax env(https://docs.github.com/en/actions/concepts/workflows-and-actions/variables): 워크플로 파일의 env 키로 정의해 한 워크플로 안에서 쓰는 변수이다. 민감하지 않은 설정 정보를 저장해 다시 쓰는 GitHub Actions 변수의 한 가지로, 워크플로를 실행하는 러너 기계에서 값이 채워진다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[워크플로 환경 변수]]
