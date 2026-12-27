---
type: source
created: 2026-12-23
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.renovatebot.com/modules/platform/github/
creator: ["Mend"]
claim: 자체 실행하는 Renovate는 GitHub App으로 돌 수 있고, 그때 1시간 뒤 만료되는 App 설치 토큰을 써야 하며 주기적으로 새로 받아야 한다.
checked: 2026-12-23
---
# Renovate GitHub App 실행

> 한 줄 요약: Renovate 공식 문서의 GitHub 플랫폼 절. aind가 AIND-Bot(GitHub App)으로 Renovate를 돌리는 근거다.

## 출처
- 저자·기관: Mend, Renovate 문서(Mend Renovate 45.49.6 기준). platform/github의 Running as a GitHub App 절, getting-started/running

## 핵심
1. Renovate를 자체 실행 GitHub App으로 돌릴 수 있고, 이때 GitHub App 설치 토큰을 써야 한다.
2. 설치 토큰은 1시간 뒤 만료돼 주기적으로 새로 받아야 한다.
3. 저장소 권한: Administration·Metadata·Dependabot alerts 읽기, Checks·Commit statuses·Contents·Issues·Merge queues·Pull requests·Workflows 읽기·쓰기. 조직 권한: Members 읽기.

## 절별 요약
- Merge queues 권한은 머지 큐를 쓰는 저장소에만 필요하다.
- 자체 실행하면 그 배포의 관리자는 운영자 자신이다(running 절).

## 내 생각
- 오래 사는 개인 토큰 대신 1시간짜리 설치 토큰을 쓰므로, 워크플로에서 실행할 때마다 토큰을 새로 받는다.
- Dependabot alerts가 읽기 권한이라, 취약점 경보 기능을 쓰려면 이 권한이 필요하다.

## 어디에 쓸까
- aind Renovate 워크플로(AIND-Bot)
