---
type: concept
created: 2026-12-29
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["grace period", "정리 유예 기간"]
en_label: "grace period"
definition: "git gc가 도달할 수 없는 객체를 지우기 전에 두는 기간으로, 수정 시각이 이 기간 안인 객체와 거기서 닿는 모든 것은 지우지 않는다. 기본은 2주이고 gc.pruneExpire로 바꾸며, 저장소에 쓰는 다른 프로세스와 동시에 돌 때 저장소가 깨지는 것을 막으려는 것이다."
scope_note: "NOTES는 이것이 완전한 해결이 아니라고 적는다. 동시에 도는 프로세스가 아직 참조를 만들지 않은 객체를 지울 위험이 남는다. \"now\"는 유예를 없애고 \"never\"는 지우기를 막는다. 작업 트리 정리(gc.worktreePruneExpire)는 3개월을 둔다."
no_broader: "정의의 상위어 「기간」은 이 지식 베이스에 개념이 없다."
related: ["[[에이징(systemd-tmpfiles)]]", "[[저장소(Git)]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# 유예 기간(Git)

> 한 줄 요약: 참조가 없는 객체도 만든 지 얼마 안 됐으면(기본 2주) 지우지 않고 기다리는 기간.

## 정의
- git gc가 도달할 수 없는 객체를 지우기 전에 두는 기간으로, 수정 시각이 이 기간 안인 객체와 거기서 닿는 모든 것은 지우지 않는다. 기본은 2주이고 gc.pruneExpire로 바꾸며, 저장소에 쓰는 다른 프로세스와 동시에 돌 때 저장소가 깨지는 것을 막으려는 것이다. [[Git 참조 설명서(Git)]]의 「git-gc, gc.pruneExpire와 NOTES」 설명에서 정리함(https://git-scm.com/docs/git-gc#Documentation/git-gc.txt-gcpruneExpire).

## 관계
- 상위 없음: 정의의 상위어 「기간」은 이 지식 베이스에 개념이 없다.
- 관련: [[에이징(systemd-tmpfiles)]]. 정의 견줌: 두 정의 모두 정해진 기간보다 오래된 것만 지운다(Git: --prune date, systemd: within a specific time frame). 종류 관계는 아니다.
- 관련: [[저장소(Git)]]. 자료: helps prevent corruption when git gc runs concurrently with another process writing to the repository

## 헷갈리는 것·비교
- NOTES는 이것이 완전한 해결이 아니라고 적는다. 동시에 도는 프로세스가 아직 참조를 만들지 않은 객체를 지울 위험이 남는다. "now"는 유예를 없애고 "never"는 지우기를 막는다. 작업 트리 정리(gc.worktreePruneExpire)는 3개월을 둔다.
- systemd-tmpfiles의 [[에이징(systemd-tmpfiles)]]도 시간이 지난 것을 지우지만, 참조 여부가 아니라 바뀌거나 읽힌 시각을 보고, BSD 잠금이 걸린 파일·폴더와 sticky 비트가 걸린 일반 파일은 건너뛴다.
