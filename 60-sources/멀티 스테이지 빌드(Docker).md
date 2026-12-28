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
url: https://docs.docker.com/build/building/multi-stage/
creator: ["Docker"]
claim: Docker 문서는 멀티 스테이지 빌드를 Dockerfile에 FROM을 여럿 써서 단계마다 새 빌드 단계를 시작하고, 필요한 산출물만 앞 단계에서 골라 복사해 최종 이미지에 남기는 방법으로 설명한다.
checked: 2026-12-28
---
# 멀티 스테이지 빌드(Docker)

> 한 줄 요약: Docker 빌드의 멀티 스테이지 기능을 설명하는 공식 문서.

## 출처
- Docker Docs, 「Multi-stage builds」.
- 읽은 곳: https://docs.docker.com/build/building/multi-stage/ (2026-12-28, 보조 에이전트가 읽고 보고)

## 핵심
1. Use multi-stage builds: Dockerfile에 FROM을 여럿 써서 FROM마다 새 빌드 단계를 시작하고, 필요한 산출물만 앞 단계에서 골라 복사해 최종 이미지에 남기는 빌드 방법.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[멀티 스테이지 빌드]]
