---
type: source
created: 2026-12-26
area: [design]
subject: [ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://ui.shadcn.com/docs/theming
creator: [shadcn]
claim: shadcn/ui는 CSS 변수로 background, foreground, primary 같은 의미 토큰을 두고, 표면 토큰과 그 위 글자색 -foreground 토큰을 짝지으며, 다크 모드는 .dark 선택자 안에서 같은 토큰을 덮어써 처리한다.
checked: 2026-12-26
---
# shadcn ui 테마 토큰(shadcn)

> 한 줄 요약: shadcn/ui 공식 문서의 Theming 쪽이다. CSS 변수로 된 의미 토큰의 이름 규칙과 목록, 기본 값을 적는다.

## 출처
- 저자·기관: shadcn/ui 공식 문서(ui.shadcn.com)
- 판: 쪽에 날짜가 없다.
- 읽은 곳: https://ui.shadcn.com/docs/theming 본문 전체(2026-12-26). 다크 모드 쪽과 Chart theming 쪽은 읽지 않았다.

## 핵심
1. 테마는 CSS 변수로 한다. 컴포넌트는 `background`, `foreground`, `primary` 같은 의미 토큰을 기본으로 쓰므로, 토큰만 덮어써 컴포넌트 클래스를 고치지 않고 모양을 바꾼다. `components.json`의 `tailwind.cssVariables`가 true여야 하고 이것이 기본이다.
2. 토큰은 표면과 글자의 짝이다. 기본 토큰이 표면 색, `-foreground` 토큰이 그 위의 글자·아이콘 색이고, 표면 쪽은 background 접미사를 뺀다(예: `primary`와 `primary-foreground`)(Token Convention).
3. 다크 모드는 `.dark` 선택자 안에서 같은 토큰을 덮어쓴다. 토큰은 CSS 파일의 `:root`와 `.dark`에 있다.

## 세부
- 토큰 목록: background/foreground, card, popover, primary, secondary, muted, accent, destructive, border, input, ring, chart-1…chart-5, sidebar 묶음, radius.
- `muted-foreground`는 설명, 플레이스홀더, 빈 상태, 도움말 글자에 쓴다고 적는다.
- 반지름: `--radius`(기본 0.625rem) 하나에서 `radius-sm`(×0.6)부터 `radius-4xl`(×2.6)까지 만든다. `--radius`를 바꾸면 전체가 바뀐다.
- 새 토큰: `:root`와 `.dark`에 정의하고 `@theme inline`으로 Tailwind에 노출한다(예: `--warning`, `--warning-foreground`).
- 기본 색 값은 oklch로 적는다. 예: 밝은 테마 `--muted-foreground: oklch(0.556 0 0)`, 바탕 `--background: oklch(1 0 0)`.
- base color 선택지: Neutral, Stone, Zinc, Mauve, Olive, Mist, Taupe.

## 어디에 쓸까
- [[디자인 토큰]]: 이름 하나에 값을 묶고 컴포넌트가 이름을 쓰는 방식의 구현 예. 형식은 DTCG JSON이 아니라 CSS 변수다.
- 이미 기대는 곳: aind ADR-0012(인증 스타터)의 화면 구성. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
