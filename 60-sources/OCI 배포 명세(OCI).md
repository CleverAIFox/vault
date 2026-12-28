---
type: source
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://github.com/opencontainers/distribution-spec/blob/main/spec.md
creator: ["Open Container Initiative"]
claim: OCI 배포 명세는 레지스트리, 저장소, 태그, 매니페스트, 다이제스트를 정의한다. 태그는 매니페스트를 가리키는 사람이 읽을 수 있는 포인터이고, 한 매니페스트에 태그가 없거나 여럿일 수 있다.
checked: 2026-12-28
---
# OCI 배포 명세(OCI)

> 한 줄 요약: 컨테이너 이미지 같은 내용물을 레지스트리로 주고받는 API를 정한 OCI 명세.

## 출처
- Open Container Initiative, 「OCI Distribution Specification」, main 갈래의 spec.md 「Definitions」 절. 판 번호는 쪽에 없다.
- 읽은 곳: https://github.com/opencontainers/distribution-spec/blob/main/spec.md (2026-12-28, 보조 에이전트가 읽고 보고)

## 핵심
1. Definitions: Tag: 매니페스트를 가리키는, 사람이 읽을 수 있게 붙인 포인터. 한 매니페스트 다이제스트에 태그가 없거나 하나거나 여럿일 수 있다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[이미지 태그]]
