---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/human-centered-computing"]
tags: []
alt_labels: ["Vega-Lite encoding"]
en_label: "encoding (Vega-Lite)"
definition: "Vega-Lite 단일 뷰 명세의 속성으로, x, y, 색 같은 인코딩 채널과 데이터 필드, 상수 시각 값, 상수 데이터 값(datum) 사이의 대응을 나타낸다. 데이터를 그래픽 마크의 시각 속성으로 인코딩하는 일은 데이터 시각화 과정의 핵심이다."
scope_note: "Vega-Lite 문서의 뜻이다. 시각화 일반의 시각적 인코딩은 이 노트의 첫 문장이 말하는 '데이터를 그래픽 마크의 시각 속성으로 인코딩하는 일'에 해당한다."
broader_partitive: ["[[단일 뷰 명세(Vega-Lite)]]"]
related: ["[[스케일(Vega-Lite)]]", "[[자료형(Vega-Lite)]]", "[[범례(Vega-Lite)]]"]
derives_from: ["[[Vega-Lite 문서(Vega)]]"]
---
# 인코딩(Vega-Lite)

> 한 줄 요약: 인코딩 채널과 데이터 필드 사이의 대응을 나타내는 Vega-Lite 명세 속성이다.

## 정의
- Vega-Lite 단일 뷰 명세의 속성으로, x, y, 색 같은 인코딩 채널과 데이터 필드, 상수 시각 값, 상수 데이터 값(datum) 사이의 대응을 나타낸다. 데이터를 그래픽 마크의 시각 속성으로 인코딩하는 일은 데이터 시각화 과정의 핵심이다. [[Vega-Lite 문서(Vega)]]의 「Encoding」 항목을 우리말로 옮겼다(https://vega.github.io/vega-lite/docs/encoding.html).

## 헷갈리는 것·비교
- Vega-Lite 문서의 뜻이다. 시각화 일반의 시각적 인코딩은 이 노트의 첫 문장이 말하는 '데이터를 그래픽 마크의 시각 속성으로 인코딩하는 일'에 해당한다.
- [[코덱]]의 인코딩(소리를 부호어나 압축한 패킷으로)과 [[문자 인코딩]](글자를 바이트로)은 이 개념과 다른 뜻이다.

## 관계
- 관련: [[스케일(Vega-Lite)]]. 자료: Vega-Lite Encoding 문서가 채널 정의의 scale 속성을 'The function that transforms values in the data domain ... to visual values ... for position and mark property channels'로 설명한다.
- 관련: [[자료형(Vega-Lite)]]. 자료: Encoding 문서가 'the channel’s field definition must describe the field name and its data type'이라고 적는다.
- 관련: [[범례(Vega-Lite)]]. 자료: 같은 문서가 색, 불투명도, 크기, 모양 채널이 데이터 필드를 인코딩할 때 범례를 만든다고 적는다.
- 상위(부분): [[단일 뷰 명세(Vega-Lite)]]. 정의 견줌: 정의가 「Vega-Lite 단일 뷰 명세의 속성으로」라 전체를 단일 뷰 명세라 적는다. 자료: 「A single view specification describes a graphical mark type (e.g., points or bars) and its encoding」(https://vega.github.io/vega-lite/docs/spec.html#single).

## 키워드 출처
- vault#36 교안 키워드 `visual-encoding`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
