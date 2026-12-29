---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["execution policy (PowerShell)"]
en_label: "PowerShell execution policy"
definition: "PowerShell이 구성 파일을 적재하고 스크립트를 실행하는 조건을 제어하는 안전 기능으로, 악성 스크립트의 실행을 막도록 돕는다."
broader_partitive: ["[[PowerShell]]"]
derives_from: ["[[PowerShell 실행 정책 설명서(Microsoft)]]"]
---
# PowerShell 실행 정책

> 한 줄 요약: PowerShell이 어떤 조건에서 스크립트를 돌릴지 정하는 안전 기능.

## 정의
- PowerShell이 구성 파일을 적재하고 스크립트를 실행하는 조건을 제어하는 안전 기능으로, 악성 스크립트의 실행을 막도록 돕는다. [[PowerShell 실행 정책 설명서(Microsoft)]]의 「about_Execution_Policies, Long description」 항목을 우리말로 옮겼다(https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies?view=powershell-7.5#long-description).

## 헷갈리는 것·비교
- 같은 문서는 실행 정책이 보안 경계가 아니라 심층 방어라고 적는다. 사용자가 스크립트 내용을 명령줄에 입력하면 쉽게 우회된다.

## 관계
- 상위(부분): [[PowerShell]]. 정의 견줌: 정의가 PowerShell의 안전 기능이라 적고, 노트의 「상위 없음」이 PowerShell 노트가 없어서라고 적는다. 자료: 「PowerShell's execution policy is a safety feature that controls the conditions under which PowerShell loads configuration files and runs scripts.」(https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies)

## 키워드 출처
- vault#36 교안 키워드 `powershell-execution-policy`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
