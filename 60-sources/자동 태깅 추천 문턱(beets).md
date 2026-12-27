---
type: source
created: 2026-12-27
area: [design]
subject: [ccs/human-centered-computing, ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.beets.io/en/v1.2.0/reference/config.html
creator: ["Adrian Sampson"]
claim: beets는 자동 태깅 후보와의 거리가 strong_rec_thresh(기본 0.04)보다 작으면 강한 추천으로 보고 묻지 않고 받아들이며, timid 모드에서는 가까운 후보도 모두 확인을 받는다. 그보다 먼 후보는 추천만 하거나 선택지를 보인다.
checked: 2026-12-27
---
# 자동 태깅 추천 문턱(beets)

> 한 줄 요약: 음악 정리 도구 beets의 설정 문서다. 자동 태깅 후보의 거리에 따라 묻지 않고 적용, 추천, 선택지 제시로 나눈다.

## 출처
- 저자: Adrian Sampson(쪽 바닥 "Copyright 2012, Adrian Sampson")
- 원제: Configuration(beets 1.2.0 documentation)
- 읽은 곳: v1.2.0 쪽 전체와 최신(stable) 쪽(https://beets.readthedocs.io/en/stable/reference/config.html)의 같은 항목(2026-12-27). 최신 쪽에서 판 번호는 확인하지 못했다.

## 핵심
1. strong_rec_thresh(match 절): 이 거리보다 가까운 후보는 강한 추천이다. 강한 추천은 timid 모드가 아니면 자동으로 받아들인다. 기본값 0.04. 거리는 0.0~1.0이라 유사도와 반대다(예: 0.10으로 두면 유사도 90% 넘는 후보를 자동으로 받는다).
2. medium_rec_thresh, rec_gap_thresh: 같은 방식으로 작동한다. 중간 추천은 제안만 하고 자동으로 확정하지 않는다. 그 밖은 선택지 목록을 보인다. 두 값의 기본값은 쪽에 없다.
3. timid: 기본 "no". 켜면 가까운 후보도 모든 자동 태깅 결과에 확인을 받는다.
4. quiet_fallback: 조용한 모드에서 강한 추천이 없으면 "skip"(기본) 또는 "asis".
5. none_rec_action: 추천이 없을 때의 기본 행동. 기본 "ask".
6. max_rec: 조건(예: 다른 출처, 일부만 맞음)에 따라 추천 등급의 상한을 둔다. 상한을 넘는 추천은 낮춘다.
7. 최신 쪽에도 strong_rec_thresh(기본 0.04)와 timid가 같은 뜻으로 있다. quiet 항목이 새로 생겼다.
8. 되돌리기: 두 쪽 모두 가져오기를 되돌리는 기능을 말하지 않는다. move 옵션은 위험할 수 있으니 백업을 두라고 한다.

## 내 생각
- 확신이 크면 묻지 않는다는 점은 [[혼합 주도 사용자 인터페이스 원칙(Horvitz)]]의 문턱과 같다. 다만 beets는 되돌리기를 제공하지 않고 백업에 맡긴다.

## 어디에 쓸까
- Ptah ADR-0002·0004: 확신이 크면 묻지 않고 적용하는 문턱, 사람이 모든 건을 확인하는 모드
- 이미 기대는 곳: ptah ADR-0002·0004(확신 문턱). 노트 링크 요청은 CleverAIFox/ptah#16(2026-12-27 조사).
