---
type: source
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: originator
url: https://martinfowler.com/articles/continuousIntegration.html
creator: ["Martin Fowler"]
claim: 지속적 통합은 팀의 각자가 적어도 하루에 한 번 변경을 공동 코드베이스에 합치고, 합칠 때마다 자동 빌드(시험 포함)로 확인하는 개발 실무다.
checked: 2026-12-27
---
# 지속적 통합(Fowler)

> 한 줄 요약: Martin Fowler의 「Continuous Integration」. 하루 한 번 이상 본줄(mainline)에 합치고, 합칠 때마다 자동 빌드와 시험으로 확인한다.

## 출처
- 저자·기관: Martin Fowler. 2001년에 쓰고 2006년, 2023년에 고쳤다. 현재 판 2024-01-18.
- 읽은 곳(2026-12-27): 머리말의 정의와 목차, 「Practices of Continuous Integration」의 앞부분(본줄에 모두 넣기 ~ 깨진 빌드 곧바로 고치기)을 원문으로 읽었다. 뒷부분(빌드를 빠르게 이후, 지속적 전달과의 차이 질문)은 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 정의(머리말): 팀의 각자가 적어도 하루에 한 번 동료의 변경과 함께 코드베이스에 합치는 개발 실무. 합칠 때마다 시험을 포함한 자동 빌드로 확인한다.
2. 실무(목차): 버전 관리되는 본줄에 모두 넣기, 빌드 자동화, 스스로 시험하는 빌드, 매일 본줄에 밀어 넣기, 본줄에 밀 때마다 빌드, 깨진 빌드 곧바로 고치기, 빌드를 빠르게, 운영과 닮은 환경에서 시험, 배포 자동화 등.
3. 본줄이 건강해야만 지속적 통합이 된다(「Fix Broken Builds Immediately」).

## 어디에 쓸까
- [[CI·CD]]
