---
type: source
created: 2026-12-23
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://www.gnu.org/software/make/manual/html_node/Standard-Targets.html
creator: ["GNU Project"]
claim: GNU 프로그램의 Makefile은 all, install, clean, check, dist 같은 정해진 목표 이름을 갖춰야 하고, check는 (있으면) 자체 시험을 돌린다.
checked: 2026-12-23
---
# GNU make 표준 목표

> 한 줄 요약: GNU make 설명서의 "사용자를 위한 표준 목표" 절. 레시피 이름을 관례에 맞추는 근거다.

## 출처
- 저자·기관: GNU Project, GNU make 설명서 16.6절 Standard Targets for Users. 설명서 판·날짜는 페이지에서 「확인 필요」

## 핵심
1. 모든 GNU 프로그램이 갖출 목표로 all, install, uninstall, clean, distclean, mostlyclean, maintainer-clean, TAGS, info, dvi, html, pdf, ps, dist, check를 든다.
2. check는 자체 시험을 수행한다. 시험 전에 프로그램을 먼저 빌드해 둬야 한다.
3. installcheck, installdirs도 권한다.

## 내 생각
- `just check`라는 이름이 GNU 관례의 check(자체 검사)와 뜻이 같다. 새 레시피 이름도 이 목록에 있으면 그 뜻을 따른다.

## 어디에 쓸까
- aind justfile 레시피 이름 규칙
- 이미 기대는 곳: aind ADR-0006(공통 버튼 다섯). 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
