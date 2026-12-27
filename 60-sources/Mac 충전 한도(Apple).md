---
type: source
created: 2026-12-25
area: [operations]
subject: [ccs/computer-systems-organization]
tags: [company/apple]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://support.apple.com/en-us/102338
creator: ["Apple"]
claim: Mac의 Charge Limit은 macOS Tahoe 26.4 이상과 Apple 실리콘 Mac에서 80~100% 사이로 완충 기준을 정하는 기능이며, 배터리 잔량 추정을 맞추려고 가끔 100%까지 충전한다.
checked: 2026-12-25
---
# Mac 충전 한도(Apple)

> 한 줄 요약: Apple 지원 문서 102338. 최적화된 배터리 충전과 충전 한도(Charge Limit)의 조건과 동작. dotfiles 맥 체크리스트 H6의 근거다.

## 출처
- Apple, "About Optimized Battery Charging and Charge Limit on Mac"(support.apple.com 102338), Published Date April 06, 2026. 2026-12-25에 페이지를 직접 읽음.

## 핵심
1. Charge Limit은 macOS Tahoe 26.4 이상과 Apple 실리콘 Mac이 필요하다. 최적화된 배터리 충전은 macOS Big Sur 11 이상이 필요하다.
2. 설정 경로는 Apple 메뉴 > 시스템 설정 > 배터리 > 충전 옆 정보(ⓘ) 버튼 > Charge Limit을 80%에서 100% 사이로 고름 > 완료.
3. 한도 근처(몇 %p 이내)까지 충전하고 멈추며 배터리 메뉴에 "Charged to [%] Limit"을 보인다. 전원에 연결된 채 5% 넘게 떨어지면 다시 충전한다. 두 기능 모두 잔량 추정을 맞추려고 가끔 100%까지 충전한다.

## 절별 요약
| 항목 | 최적화된 배터리 충전 | Charge Limit |
| --- | --- | --- |
| 필요 조건 | macOS Big Sur 11 이상 | macOS Tahoe 26.4 이상, Apple 실리콘 Mac |
| 동작 | 기기 내 학습으로 충전 습관을 배워, 오래 연결될 것으로 예측되면 80% 넘는 충전을 미룸 | 사용자가 정한 한도를 완충으로 봄 |
| 메뉴 표시 | "Charging On Hold" | "Charged to [%] Limit" |
| 바로 100% | "Charge to Full Now" | "Charge to Full Now" |

- 한도 선택지가 몇 % 단위인지는 문서에 적혀 있지 않다(확인 필요).
- 어떤 Mac 모델이 대상인지는 "Mac with Apple silicon"으로만 적혀 있고 노트북 한정이라는 말은 없다. 배터리가 있는 기기에만 의미가 있다(추정).

## 이슈의 기록과 다른 점
- 이슈의 "macOS 26.4+"와 같다. 문서는 여기에 Apple 실리콘 조건을 더 붙인다. dotfiles 체크리스트 H6에는 두 조건이 모두 적혀 있다.

## 내 생각
- H6의 "가끔 100%까지 충전하는 건 정상"은 이 문서의 마지막 문장이 근거다.
- H6 확인 스크립트가 보는 powerd 충전 정책은 이 문서에 나오지 않는다. 그래서 확인이 틀려도 경고만 내는 지금 설계가 맞다.

## 어디에 쓸까
- [[06 운영]]
