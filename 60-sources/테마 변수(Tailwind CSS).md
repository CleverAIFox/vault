---
type: source
created: 2026-12-29
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://tailwindcss.com/docs/theme
creator: [Tailwind Labs]
claim: Tailwind CSS의 테마 변수는 @theme로 정의하는 특별한 CSS 변수로 어떤 유틸리티 클래스가 생길지 정하며, 기본 테마의 간격 단위 --spacing은 0.25rem이다.
checked: 2026-12-29
---
# 테마 변수(Tailwind CSS)

> 한 줄 요약: Tailwind CSS가 유틸리티 클래스를 만드는 근거인 테마 변수와 그 기본값을 설명하는 공식 문서다.

## 출처
- 원제: Theme variables - Core concepts - Tailwind CSS
- 저자·기관: Tailwind Labs(Tailwind CSS 공식 문서)
- 판/날짜: 문서 머리에 v4.3이 표시된다. 쪽의 날짜는 없다(확인 필요).
- 읽은 곳: https://tailwindcss.com/docs/theme 「What are theme variables?」, 「Theme variable namespaces」, 「Default theme variables」, 「Default theme variable reference」; https://tailwindcss.com/docs/padding 「Quick reference」, 「Customizing your theme」(2026-12-29 읽음)
- 종류: 공식 문서(제품 문서). 이 제품의 동작과 기본값의 근거로만 쓴다. 더 좋은 자료: 원자료다.

## 핵심
1. 테마 변수는 `@theme` 지시어로 정의하는 특별한 CSS 변수로, 프로젝트에 어떤 유틸리티 클래스가 있을지에 영향을 준다(What are theme variables?).
2. 테마 변수는 네임스페이스로 나뉘고, 네임스페이스마다 유틸리티 클래스나 변형 API가 대응한다. `--spacing-*`는 `px-4`, `max-h-16` 같은 간격·크기 유틸리티에 대응한다(Theme variable namespaces).
3. `tailwindcss`를 가져오면 `theme.css`의 기본 테마 변수가 함께 들어온다. 기본 테마 목록에 `--spacing: 0.25rem`이 있다(Default theme variable reference).
4. 패딩 유틸리티 `p-<number>`는 `padding: calc(var(--spacing) * <number>)`로 정의된다. `p-*`, `px-*`, `py-*` 같은 패딩 유틸리티는 `--spacing` 테마 변수로 움직이고, 자기 테마에서 바꿀 수 있다(padding 쪽 Quick reference, Customizing your theme).
5. 기본 테마 변수를 `@theme` 안에서 다시 정의해 덮어쓸 수 있고, `--*: initial`로 기본 테마를 통째로 끌 수 있다(Overriding the default theme).
6. 컴파일하면 테마 변수는 보통의 CSS 변수(`:root`)로 바뀌어 사용자 CSS와 인라인 스타일에서 쓸 수 있다(Using your theme variables).

## 어디에 쓸까
- aind#78: 간격 토큰의 단위(0.25rem). `p-4`는 기본값에서 1rem이 된다(0.25rem × 4, 핵심 3·4에서 계산).
- [[디자인 토큰]]
