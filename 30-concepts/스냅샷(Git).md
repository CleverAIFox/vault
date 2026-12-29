---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["snapshot"]
en_label: "snapshot"
definition: "커밋할 때, 곧 프로젝트 상태를 저장할 때 Git이 그 순간 모든 파일의 모습을 찍어 저장한 것이다. 바뀌지 않은 파일은 다시 저장하지 않고 이미 저장한 같은 파일에 대한 링크만 둔다."
no_broader: "정의와 자료가 상위 개념을 말하지 않음: 정의가 「…저장한 것이다」로 상위어가 없다."
related: ["[[커밋(Git)]]"]
derives_from: ["[[Pro Git 2판(Chacon·Straub)]]"]
---
# 스냅샷(Git)

> 한 줄 요약: 커밋하는 순간 프로젝트 전체 파일의 모습을 찍어 둔 것.

## 정의
- 커밋할 때, 곧 프로젝트 상태를 저장할 때 Git이 그 순간 모든 파일의 모습을 찍어 저장한 것이다. 바뀌지 않은 파일은 다시 저장하지 않고 이미 저장한 같은 파일에 대한 링크만 둔다. [[Pro Git 2판(Chacon·Straub)]]의 「1.3 Snapshots, Not Differences」 항목을 우리말로 옮겼다(https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F#_snapshots_not_differences).

## 헷갈리는 것·비교
- 파일별 변경 목록(델타)으로 저장하는 다른 버전 관리 시스템의 방식과 다르다.

## 관계
- 이것을 먼저 알아야 하는 것: [[파일 상태(Git)]]. 자료: Pro Git이 추적 파일을 "files that were in the last snapshot"으로 정의한다.
- 관련: [[커밋(Git)]]. 자료: Pro Git이 커밋할 때마다 스냅샷을 찍고 그 참조를 저장한다고 쓴다.
- 상위 없음: 정의와 자료가 상위 개념을 말하지 않음: 정의가 「…저장한 것이다」로 상위어가 없다.

## 키워드 출처
- vault#36 교안 키워드 `snapshot`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
