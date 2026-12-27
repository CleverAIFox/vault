---
type: source
created: 2026-12-25
area: [testing, configuration]
subject: [ccs/software-and-its-engineering]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://abseil.io/resources/swe-book/html/ch23.html
creator: ["Rachel Tannenbaum"]
claim: 병합 전(presubmit)에는 빠르고 믿을 만한 시험만 돌리고, 크고 느린 시험은 병합 뒤(post-submit)에 돌린다.
checked: 2026-12-26
---
# 프리서브밋과 포스트서브밋(Tannenbaum)

> 한 줄 요약: 병합 전에는 빠른 시험만 돌리고, 나머지는 병합 뒤에 돌려 잡는 Google의 CI 방식이다.

## 출처
- 저자: Rachel Tannenbaum. 편집 Lisa Carey
- 원제: Continuous Integration (Software Engineering at Google 23장)
- 연도: 2020년 3월에 나왔다. 엮은이는 Titus Winters, Tom Manshreck, Hyrum Wright다. 책 소개 페이지(https://abseil.io/resources/swe-book)의 "In March, 2020, we published a book titled "Software Engineering at Google""로 확인했다(2026-12-26).
- 확인 범위: 2026-12-25에 웹판 앞쪽 약 4만 자를 읽었다. 뒤쪽은 읽지 못했다.

## 핵심
1. 병합 전 검사에는 빠르고 믿을 만한 시험만 넣는다.
2. 모든 시험을 병합 전에 돌리면 비용이 크고, 불안정한 시험이 상관없는 변경을 막는다.
3. 병합 뒤에는 TAP가 영향받을 수 있는 시험을 모두 비동기로 돌린다.

## 절별 요약
- 피드백은 빠른 것부터 온다. 버그는 늦게 잡을수록 고치는 비용이 커진다.
- 다른 파일을 고친 두 변경이 함께 시험을 깨는 일(mid-air collision)은 병합 전 검사로 못 막는다.
- 외부 의존이 없는 밀폐 시험(hermetic test)은 결정적이라 병합 전에 알맞다.
- 병합 전 검사를 통과하면 나머지 시험도 95% 넘게 통과한다고 적는다.
- 팀마다 빌드 담당(Build Cop)이 깨진 빌드를 고친다. 되돌리기를 먼저 쓴다.

## 내 생각
- vault의 커밋 훅은 10초 안의 빠른 검사만 돌리고, 느린 검사는 CI에 둔다. 같은 나눔이다.

## 어디에 쓸까
- [[비소급]]
- [[증분 처리]]
- 보존(2026-12-27 조사, 지금 기대는 노트·ADR 없음). 꺼내 볼 때: aind ADR-0011(검사의 때와 자리)에서 병합 전과 뒤에 돌릴 검사를 다시 나눌 때.
