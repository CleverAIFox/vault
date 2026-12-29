---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "deployment gate (Azure Pipelines)"
definition: "배포가 진행되기 전에 특정 기준을 충족하는지 확인하려고 Azure Pipelines의 릴리스 파이프라인에 추가하는 것이다."
scope_note: "같은 문서는 게이트를 릴리스 단계의 배포 전·배포 후 조건에 정의하고, 외부 서비스의 상태 신호를 자동으로 모아 릴리스 진행을 제어한다고 적는다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 전체인 「릴리스 파이프라인(Azure Pipelines)」 노트가 없다."
derives_from: ["[[Azure Pipelines 배포 게이트(Microsoft)]]"]
---
# 배포 게이트(Azure Pipelines)

> 한 줄 요약: 기준을 채워야 다음 배포로 넘어가게 하는 릴리스 파이프라인의 관문.

## 정의
- 배포가 진행되기 전에 특정 기준을 충족하는지 확인하려고 Azure Pipelines의 릴리스 파이프라인에 추가하는 것이다. [[Azure Pipelines 배포 게이트(Microsoft)]]의 「Deployment gates concepts」 항목을 우리말로 옮겼다(https://learn.microsoft.com/en-us/azure/devops/pipelines/release/approvals/gates?view=azure-devops).

## 헷갈리는 것·비교
- 같은 문서는 게이트를 릴리스 단계의 배포 전·배포 후 조건에 정의하고, 외부 서비스의 상태 신호를 자동으로 모아 릴리스 진행을 제어한다고 적는다.

## 관계
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 전체인 「릴리스 파이프라인(Azure Pipelines)」 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `deployment-gate`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
