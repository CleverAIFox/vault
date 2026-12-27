---
type: source
created: 2026-12-26
area: [design]
subject: [ccs/human-centered-computing]
tags: [company/apple]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developer.apple.com/design/human-interface-guidelines/dark-mode
creator: [Apple]
claim: 앱은 시스템의 다크 모드 설정을 따르고, 상황에 맞춰 바뀌는 시맨틱 색을 쓰며, 색 대비를 4.5:1 이상, 작은 글자는 7:1을 목표로 한다.
checked: 2026-12-26
---
# 다크 모드(Apple)

> 한 줄 요약: Apple Human Interface Guidelines의 다크 모드 지침이다. 앱만의 모양 설정을 두지 말고 시스템 색을 쓰라고 한다.

## 출처
- 저자·기관: Apple, Human Interface Guidelines 「Dark Mode」
- 읽은 것: 지침 페이지 본문(영어판). 페이지의 마지막 변경 기록은 2024-08-06이다

## 핵심
- iOS, iPadOS, macOS, tvOS에서 사람들은 다크 모드를 기본으로 고르는 일이 많고, 모든 앱이 그 설정을 따르길 기대한다. visionOS와 watchOS는 다크 모드를 지원하지 않는다.
- 앱만의 모양 설정을 두지 않는다. 설정을 두 번 해야 하고, 시스템 설정에 반응하지 않으면 앱이 고장 났다고 여길 수 있다.
- 두 모양 모두에서 좋아 보여야 한다. 하루 동안 모양이 저절로 바뀌는 Auto 설정도 있어, 앱이 도는 중에 바뀔 수 있다.
- Increase Contrast와 Reduce Transparency를 따로, 또 함께 켠 상태에서도 읽히는지 시험한다.
- 몰입형 미디어 앱처럼 드문 경우에는 늘 어두운 모양만 써도 된다.
- 다크 모드 색은 밝은 모드 색을 단순히 뒤집은 것이 아니다.
- 모양에 따라 바뀌는 시맨틱 색을 쓴다. 직접 색이 필요하면 Xcode 에셋 카탈로그에 밝은 판과 어두운 판을 둔다. 고정 색값은 피한다.
- 색 대비는 최소 4.5:1이다. 직접 정한 전경·배경 색은 7:1을 목표로 하고, 작은 글자에서 특히 그렇다.
- 흰 바탕이 있는 콘텐츠 이미지는 살짝 어둡게 해 주변에서 빛나 보이지 않게 한다.
- 아이콘은 SF Symbols를 쓴다. 필요하면 밝은 모양과 어두운 모양의 아이콘을 따로 만든다.
- iOS·iPadOS는 배경색을 base와 elevated 두 벌로 둔다. 앞에 뜬 화면(팝오버, 모달 시트)은 더 밝은 elevated를 쓴다. 직접 정한 배경색은 이 구분을 흐린다.
- macOS는 그래파이트 강조색을 고르면 창 배경이 바탕화면 그림의 색을 띤다(desktop tinting). 직접 만든 구성 요소는 색이 없는 상태일 때만 약간 투명하게 한다.

## 어디에 쓸까
- 쓸 곳: CleverAIFox/aind#78(인증 스타터 v1, aind 0.11.0)의 OS 라이트·다크 테마(2026-12-27 조사).
