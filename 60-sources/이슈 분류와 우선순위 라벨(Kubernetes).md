---
type: source
created: 2026-12-27
area: [management, process]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://kubernetes.dev/docs/guide/issue-triage
creator: ["The Kubernetes Authors"]
claim: Kubernetes는 우선순위를 라벨 다섯(critical-urgent, important-soon, important-longterm, backlog, awaiting-more-evidence)으로 두고, 라벨이 없으면 아직 분류하지 않은 것으로 본다. 90일 활동이 없으면 봇이 stale 표시를 붙이고 결국 자동으로 닫는다.
checked: 2026-12-27
---
# 이슈 분류와 우선순위 라벨(Kubernetes)

> 한 줄 요약: Kubernetes 기여자 안내 「Issue Triage Guidelines」. 우선순위 라벨 다섯과, 오래 움직이지 않는 이슈를 닫는 규칙이 있다.

## 출처
- 저자·기관: The Kubernetes Authors, Kubernetes Contributors 「Issue Triage Guidelines」. 수정 날짜 표시는 없다.
- 읽은 곳: 쪽 전체(Step One~Five, Further Notes)를 원문으로 읽었다(2026-12-27).

## 핵심
1. 라벨이 없으면 아직 검토·우선순위 지정을 하지 않은 것이다(Step Three).
2. `priority/critical-urgent`: 하던 일을 멈춘다. 다음 릴리스 전에 고친다. 팀 리더가 실제로 작업되는지 챙긴다.
3. `priority/important-soon`: 지금이나 곧 사람을 붙인다. 다음 릴리스에 맞추면 좋지만 릴리스를 막지는 않는다.
4. `priority/important-longterm`: 길게 보면 중요하지만 지금 사람이 없을 수 있고 여러 릴리스가 걸릴 수 있다.
5. `priority/backlog`: 있으면 좋다는 데 동의하지만 곧 할 사람이 없다. 기여를 환영한다.
6. `priority/awaiting-more-evidence`: 쓸모 있을 수 있지만 아직 근거가 부족하다. 좋은 생각을 잊지 않게 두는 자리다.
7. 우선순위가 틀렸다고 보면 댓글로 다른 안을 내라고 한다. 단계 수를 줄이라는 말은 없다.
8. 따라가기(Step Five): 90일 활동이 없으면 봇이 `lifecycle/stale`을 붙이고, 막지 않으면 결국 자동으로 닫는다. 버그에 20일 답이 없으면 닫는다.
9. 새 이슈에는 `needs-triage`가 붙고, 맡은 SIG가 `/triage accepted`로 바꾼다(Step One).

## 어디에 쓸까
- CleverAIFox/aind#113(라벨 「급함」 기준, 오래된 이슈 처리)
