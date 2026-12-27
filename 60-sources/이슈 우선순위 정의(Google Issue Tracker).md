---
type: source
created: 2026-12-27
area: [management, process]
subject: [ccs/software-and-its-engineering]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developers.google.com/issue-tracker/concepts/issues
creator: ["Google"]
claim: Google Issue Tracker는 우선순위를 P0~P4 다섯 단계로 정의하고 P2를 기본값으로 둔다. 판단 기준은 영향 범위와 우회 방법의 유무다. 같은 쪽은 심각도 단계를 정의하지 않는다.
checked: 2026-12-27
---
# 이슈 우선순위 정의(Google Issue Tracker)

> 한 줄 요약: Google Issue Tracker 문서 「Issues」의 우선순위 표. P0~P4 다섯 단계를 영향 범위와 우회 방법으로 가르고, 기본은 P2다.

## 출처
- 저자·기관: Google, Issue Tracker 문서 「Issues」. 갱신 날짜 표시는 읽은 본문에 없었다.
- 읽은 곳: 쪽 전체(「Issue fields」의 「Issue priority」 등 모든 절)를 원문으로 읽었다(2026-12-27). 링크된 「Glossary of Fields」는 읽지 않았다.

## 핵심
1. 우선순위는 이슈의 중요도이고 필수 칸이다. 팀마다 기준이 다르며, 표는 흔히 쓰는 방식이라고 한다.
2. P0: 곧바로, 필요한 만큼 자원을 써서 다룬다. 전체 장애나 핵심 기능을 모두가 못 쓰고 우회 방법이 없을 때.
3. P1: 빨리 다룬다. 많은 사용자에게 크게 영향을 주고 우회가 부분적이거나 너무 힘들 때.
4. P2: 적당한 시간 안에 다룬다. P0·P1감이지만 적당한 우회가 있을 때 등. 기본 우선순위다.
5. P3: 할 수 있을 때 다룬다. P4: 언젠가 다룬다.
6. 심각도(severity)는 칸 이름으로만 나오고, 이 쪽에 단계 정의는 없다.

## 어디에 쓸까
- CleverAIFox/aind#113(라벨 「급함」 기준)
