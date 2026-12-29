---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/human-centered-computing"]
tags: []
alt_labels: ["Vega-Lite type", "temporal(Vega-Lite)"]
en_label: "data type (Vega-Lite)"
definition: "필드를 지정한 Vega-Lite 채널 정의가 측정 수준에 따라 기술해야 하는, 인코딩되는 데이터의 유형이다. quantitative, temporal, ordinal, nominal, geojson이 있다."
no_broader: "정의의 상위어 「데이터의 유형」은 측정 수준(quantitative, nominal 등)으로, 원소와 연산으로 특징짓는 자료형과 뜻이 달라 잇지 않는다. 채널 정의의 부분이라는 상위 개념 노트(Vega-Lite 채널 정의)도 없다."
related: ["[[인코딩(Vega-Lite)]]", "[[날짜·시간 변수]]"]
derives_from: ["[[Vega-Lite 문서(Vega)]]"]
---
# 자료형(Vega-Lite)

> 한 줄 요약: 측정 수준에 따른 Vega-Lite 필드의 데이터 유형이다.

## 정의
- 필드를 지정한 Vega-Lite 채널 정의가 측정 수준에 따라 기술해야 하는, 인코딩되는 데이터의 유형이다. quantitative, temporal, ordinal, nominal, geojson이 있다. [[Vega-Lite 문서(Vega)]]의 「Type」 항목을 우리말로 옮겼다(https://vega.github.io/vega-lite/docs/type.html).

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| temporal(Vega-Lite) | temporal | "2015-03-07 12:32:17", "17:01", "2015-03-16", "2015", 1552199579097(타임스탬프) 같은 날짜·시각과 시각을 받는 데이터 유형이다. | [[Vega-Lite 문서(Vega)]] 「Type > Temporal」 https://vega.github.io/vega-lite/docs/type.html#temporal |  |

## 관계
- 관련: [[인코딩(Vega-Lite)]]. 자료: Encoding 문서가 'the channel’s field definition must describe the field name and its data type'이라고 적는다.
- 상위 없음: 정의의 상위어 「데이터의 유형」은 측정 수준(quantitative, nominal 등)으로, 원소와 연산으로 특징짓는 자료형과 뜻이 달라 잇지 않는다. 채널 정의의 부분이라는 상위 개념 노트(Vega-Lite 채널 정의)도 없다.
- 관련: [[날짜·시간 변수]]. 자료: Vega-Lite 문서가 temporal을 날짜·시각 값을 받는 데이터 유형으로 적어, 같은 종류의 값을 채널 쪽에서 부르는 이름이다.
