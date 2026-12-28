---
type: source
created: 2026-12-28
area: ["operations"]
subject: ["ccs/computer-systems-organization", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.docker.com/reference/cli/dockerd/
creator: ["Docker Inc."]
claim: "dockerd는 컨테이너를 관리하는 상주 프로세스이며 클라이언트와 다른 실행 파일이다."
checked: 2026-12-28
---
# dockerd 참조(Docker)

> 한 줄 요약: dockerd는 컨테이너를 관리하는 상주 프로세스이며 클라이언트와 다른 실행 파일이다.

## 출처
- Docker Docs 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.docker.com/reference/cli/dockerd/#description, 2026-12-28

## 핵심
1. dockerd Description(https://docs.docker.com/reference/cli/dockerd/#description): 컨테이너를 관리하는, 계속 떠 있는 Docker 프로세스이다. Docker는 데몬과 클라이언트에 서로 다른 실행 파일을 쓰며, 데몬은 dockerd로 실행한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[도커 데몬]]
