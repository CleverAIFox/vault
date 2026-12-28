---
type: source
created: 2026-12-28
area: ["operations", "security"]
subject: ["ccs/security-and-privacy", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.github.com/en/actions/concepts/security/secrets
creator: ["GitHub"]
claim: "시크릿은 조직·저장소·환경에 민감한 정보를 저장해 워크플로에서 쓰는 변수이며, 전송 전에 암호화되고 로그에서 가려진다."
checked: 2026-12-28
---
# GitHub Actions 시크릿(GitHub)

> 한 줄 요약: 시크릿은 조직·저장소·환경에 민감한 정보를 저장해 워크플로에서 쓰는 변수이며, 전송 전에 암호화되고 로그에서 가려진다.

## 출처
- GitHub Docs 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.github.com/en/actions/concepts/security/secrets, 2026-12-28

## 핵심
1. About secrets(https://docs.github.com/en/actions/concepts/security/secrets#about-secrets): 조직, 저장소, 저장소 환경에 민감한 정보를 저장해 GitHub Actions 워크플로에서 쓰도록 만드는 변수이다. GitHub Actions는 워크플로에 명시적으로 넣은 시크릿만 읽을 수 있다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[시크릿(GitHub Actions)]]
