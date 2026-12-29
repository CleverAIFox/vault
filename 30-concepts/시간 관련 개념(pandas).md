---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["날짜·시각(pandas)", "date times", "시간 차이(pandas)", "time deltas", "기간(pandas)", "time spans", "날짜 오프셋(pandas)", "date offsets"]
en_label: "time related concepts (pandas)"
definition: "pandas가 다루는 네 가지 일반적인 시간 개념으로, 날짜·시각(date times), 시간 차이(time deltas), 기간(time spans), 날짜 오프셋(date offsets)이다."
no_broader: "정의가 pandas의 네 시간 개념을 나열할 뿐 상위어를 말하지 않는다."
related: ["[[인덱스(pandas)]]", "[[datetime 모듈]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# 시간 관련 개념(pandas)

> 한 줄 요약: pandas의 날짜·시각, 시간 차이, 기간, 날짜 오프셋 네 개념이다.

## 정의
- pandas가 다루는 네 가지 일반적인 시간 개념으로, 날짜·시각(date times), 시간 차이(time deltas), 기간(time spans), 날짜 오프셋(date offsets)이다. [[pandas 문서(pandas)]]의 「Time series / date functionality: Overview」 항목을 우리말로 옮겼다(https://pandas.pydata.org/docs/user_guide/timeseries.html#overview).

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| 날짜·시각(pandas) | date times | 시간대를 지원하는 특정 날짜와 시각이다. 스칼라 클래스는 Timestamp, 배열 클래스는 DatetimeIndex이고, pandas 자료형은 datetime64[us] 또는 datetime64[us, tz]이며, to_datetime이나 date_range로 만든다. | [[pandas 문서(pandas)]] 「Overview」 https://pandas.pydata.org/docs/user_guide/timeseries.html#overview |  |
| 시간 차이(pandas) | time deltas | 절대적인 시간 길이다. 스칼라 클래스는 Timedelta, 배열 클래스는 TimedeltaIndex이고, pandas 자료형은 timedelta64[us]이며, to_timedelta나 timedelta_range로 만든다. | [[pandas 문서(pandas)]] 「Overview」 https://pandas.pydata.org/docs/user_guide/timeseries.html#overview |  |
| 기간(pandas) | time spans | 한 시점과 그에 딸린 빈도로 정해지는 시간의 폭이다. 스칼라 클래스는 Period, 배열 클래스는 PeriodIndex이고, pandas 자료형은 period[freq]이며, Period나 period_range로 만든다. | [[pandas 문서(pandas)]] 「Overview」 https://pandas.pydata.org/docs/user_guide/timeseries.html#overview |  |
| 날짜 오프셋(pandas) | date offsets | 달력 산술을 따르는 상대적인 시간 길이다. 스칼라 클래스는 DateOffset이고 배열 클래스와 pandas 자료형은 없으며, DateOffset으로 만든다. | [[pandas 문서(pandas)]] 「Overview」 https://pandas.pydata.org/docs/user_guide/timeseries.html#overview |  |

## 관계
- 관련: [[인덱스(pandas)]]. 자료: 같은 쪽이 'Timestamp and Period can serve as an index. Lists of Timestamp and Period are automatically coerced to DatetimeIndex'라고 적는다.
- 관련: [[datetime 모듈]]. 자료: 같은 쪽이 날짜·시각과 시간 차이를 각각 표준 라이브러리의 datetime.datetime, datetime.timedelta와 비슷하다고 적는다.
- 상위 없음: 정의가 pandas의 네 시간 개념을 나열할 뿐 상위어를 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `datetime-index`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
