---
type: source
created: 2026-12-26
area: [design]
subject: [ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
creator: [W3C]
claim: 본문 글자는 바탕과 4.5:1(AAA는 7:1), 큰 글자는 3:1(AAA는 4.5:1), UI 구성 요소와 필요한 그래픽은 3:1 이상의 대비가 있어야 한다.
checked: 2026-12-26
---
# WCAG 대비 기준(W3C)

> 한 줄 요약: WCAG의 대비 성공 기준 셋(1.4.3, 1.4.6, 1.4.11)이 글자와 UI에 요구하는 대비율과 그 근거다.

## 출처
- 저자·기관: W3C Web Accessibility Initiative
- 읽은 것: WCAG 2.2 이해 문서(Understanding) 세 쪽의 본문
  - 1.4.3 Contrast (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
  - 1.4.6 Contrast (Enhanced): https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html
  - 1.4.11 Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

## 핵심

| 기준 | 수준 | 대상 | 대비율 |
| --- | --- | --- | --- |
| 1.4.3 | AA | 글자, 글자 이미지 | 4.5:1, 큰 글자 3:1 |
| 1.4.6 | AAA | 글자, 글자 이미지 | 7:1, 큰 글자 4.5:1 |
| 1.4.11 | AA | UI 구성 요소, 이해에 필요한 그래픽 | 인접 색과 3:1 |

- 큰 글자는 18pt 이상 또는 굵은 14pt 이상이다. CSS 픽셀로는 약 24px과 18.5px다.
- 대비율은 기준값이다. 반올림하지 않는다. 4.499:1은 4.5:1을 넘지 못한다.
- 비활성 UI의 글자, 순수 장식, 보이지 않는 글자, 다른 시각 내용이 많은 사진 속 글자, 로고·브랜드 이름에는 대비 요구가 없다.
- 대비는 색상(hue)이 아니라 밝기 차이로 잰다. 색각 이상이 있어도 밝기 대비 지각은 나빠지지 않기 때문이다.
- 숫자의 근거: 정상 시력의 최소 권장값 3:1에, 시력 20/40에서 대비 감도가 약 1.5배 떨어지는 것을 곱해 4.5:1이 나온다. 같은 논리로 20/80이면 약 7:1이다.
- 1.4.11은 컨트롤을 알아보고 쓰는 데 필요한 시각 정보와 상태(선택, 초점 등) 표시에 적용한다. 비활성 컨트롤, 브라우저가 정한 모양을 바꾸지 않은 컨트롤, 특정 표현 자체가 정보인 그래픽은 빠진다.

## 어디에 쓸까
- [[플레이스홀더]]: 플레이스홀더 글자 색이 1.4.3을 넘는지 볼 때
- 이미 기대는 곳: aind ADR-0012(인증 스타터)의 대비 시험. ADR은 기준 문장을 요약으로만 읽었다고 「확인 필요」로 적었다. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
