---
type: source
created: 2026-12-26
area: [construction, quality]
subject: [ccs/software-and-its-engineering]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developer.android.com/studio/write/lint
creator: ["Android Developers"]
claim: 지금 있는 경고를 기준선 파일에 적어 두면 그 뒤에는 새로 생긴 문제만 보고된다. 그래서 옛 문제를 먼저 다 고치지 않아도 lint로 빌드를 실패시킬 수 있다.
checked: 2026-12-26
---
# Lint 기준선(Android)

> 한 줄 요약: Android Lint가 지금 있는 경고를 파일에 적어 두고 새 경고만 보고하게 하는 기능이다.

## 출처
- 기관: Android Developers(Google)
- 원제: Improve your code with lint checks 가운데 "Create a warnings baseline" 절
- 페이지 갱신일: 2026-12-24(페이지 표기). 기능이 들어온 판은 이 페이지에 없다. 확인 필요다.

## 핵심
1. 지금의 경고를 스냅숏으로 떠서 기준선(baseline)으로 삼으면 이후 검사에서 새 문제만 보고된다.
2. 기준선이 있으면 옛 문제를 먼저 고치지 않아도 lint로 빌드를 실패시킬 수 있다.
3. 기준선 파일 `lint-baseline.xml`은 버전 관리에 넣어 함께 쓸 수 있다.

## 절별 요약
- 만들기: `build.gradle`의 `lint` 블록에 `baseline = file("lint-baseline.xml")`을 넣고 lint를 돌린다. 처음 돌리면 파일이 생기고, 그 뒤로는 읽기만 한다. 새로 만들려면 파일을 지우고 다시 돌린다.
- 특정 문제 종류만 기준선에 넣으려면 `checkOnly`로 고른다.
- 기준선이 켜져 있으면 몇 개 문제가 기준선 때문에 걸러졌다는 안내 경고가 나온다. 언젠가 모두 고쳐야 한다는 것을 잊지 않게 하려는 것이다.
- 이 안내 경고는 더는 보고되지 않는 문제, 곧 고친 문제도 알려 준다. 그러면 기준선을 다시 만들어 고친 문제가 몰래 돌아오는 것을 막을 수 있다.
- IDE의 일괄 검사에는 기준선이 적용되지만, 편집 중 백그라운드 검사에는 적용되지 않는다. 옛 경고가 많아도 손대는 곳에서는 고치게 하려는 것이다.

## 내 생각
- ESLint 일괄 억제([[ESLint 일괄 억제(ESLint)]])와 같은 생각이다. 다른 점이 있다. ESLint는 고친 억제가 남으면 0이 아닌 코드로 끝나고, Android Lint는 안내 경고로 알린다.

## 어디에 쓸까
- [[비소급]]
