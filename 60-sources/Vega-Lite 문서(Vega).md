---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/human-centered-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://vega.github.io/vega-lite/docs/
creator: ["vega(GitHub 조직)"]
claim: "Vega-Lite 문법의 인코딩, 스케일, 자료형 같은 명세 요소를 정의하는 공식 문서다."
checked: 2026-12-28
---
# Vega-Lite 문서(Vega)

> 한 줄 요약: Vega-Lite 문법의 인코딩, 스케일, 자료형 같은 명세 요소를 정의하는 공식 문서다.

## 출처
- 온라인 문서(2026-12-28 접속)
- 읽은 곳: https://vega.github.io/vega-lite/docs/encoding.html, scale.html, type.html 2026-12-28 (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Encoding(https://vega.github.io/vega-lite/docs/encoding.html): Vega-Lite 단일 뷰 명세의 속성으로, x, y, 색 같은 인코딩 채널과 데이터 필드, 상수 시각 값, 상수 데이터 값(datum) 사이의 대응을 나타낸다. 데이터를 그래픽 마크의 시각 속성으로 인코딩하는 일은 데이터 시각화 과정의 핵심이다.
2. Scale(https://vega.github.io/vega-lite/docs/scale.html): 데이터 값(수, 날짜, 문자열 등)의 정의역을 시각 값(픽셀, 색, 크기)의 치역으로 바꾸는 함수다.
3. Type(https://vega.github.io/vega-lite/docs/type.html): 필드를 지정한 Vega-Lite 채널 정의가 측정 수준에 따라 기술해야 하는, 인코딩되는 데이터의 유형이다. quantitative, temporal, ordinal, nominal, geojson이 있다.
4. Type > Temporal(https://vega.github.io/vega-lite/docs/type.html#temporal): "2015-03-07 12:32:17", "17:01", "2015-03-16", "2015", 1552199579097(타임스탬프) 같은 날짜·시각과 시각을 받는 데이터 유형이다.
5. Legend(https://vega.github.io/vega-lite/docs/legend.html): 범례(Vega-Lite)는 축처럼 스케일을 시각화하되, 위치가 아닌 색, 모양, 크기 같은 치역을 가진 스케일의 해석을 돕는 Vega-Lite의 구성 요소다.
6. View Specification > Single View Specifications(https://vega.github.io/vega-lite/docs/spec.html#single): 마크 유형 하나로 데이터를 시각화하는 뷰 하나를 기술하는 Vega-Lite 명세로, 그래픽 마크 유형(점, 막대 등)과 그 인코딩, 곧 데이터 값과 마크 속성 사이의 대응을 기술한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[인코딩(Vega-Lite)]], [[스케일(Vega-Lite)]], [[자료형(Vega-Lite)]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[범례(Vega-Lite)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[단일 뷰 명세(Vega-Lite)]]
