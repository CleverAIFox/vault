---
type: source
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://pandas.pydata.org/docs/
creator: ["pandas development team"]
claim: "pandas 공식 문서로, Series, DataFrame, Index 같은 자료 구조와 API를 설명한다."
checked: 2026-12-28
---
# pandas 문서(pandas)

> 한 줄 요약: pandas 공식 문서로, Series, DataFrame, Index 같은 자료 구조와 API를 설명한다.

## 출처
- pandas 3.1.2 documentation, © 2026, pandas via NumFOCUS, Inc.
- 읽은 곳: user_guide/dsintro.html, reference/api/pandas.Series.html, reference/api/pandas.Index.html (2026-12-28)

## 핵심
1. Intro to data structures — Series(https://pandas.pydata.org/docs/user_guide/dsintro.html#series): 정수, 문자열, 부동소수점 수, Python 객체 등 어떤 자료형이든 담을 수 있는, 레이블이 붙은 1차원 배열이다. 축 레이블들을 모아 인덱스라고 부른다.
2. pandas.Index(https://pandas.pydata.org/docs/reference/api/pandas.Index.html#pandas.Index): 인덱싱과 정렬(alignment)에 쓰는 불변 시퀀스로, 모든 pandas 객체의 축 레이블을 저장하는 기본 객체다.
3. User Guide > Time series > Resampling(https://pandas.pydata.org/docs/user_guide/timeseries.html#resampling): 빈도 변환(예: 초 단위 데이터를 5분 단위 데이터로 바꾸기) 중에 pandas가 수행하는 연산이다. resample()은 시간 기반 groupby 뒤에 각 그룹에 축약 메서드를 적용한다.
4. User Guide > Essential basic functionality > Function application(https://pandas.pydata.org/docs/user_guide/basics.html#function-application): 자기 함수나 다른 라이브러리의 함수를 pandas 객체에 적용하는 일로, 함수가 DataFrame이나 Series 전체, 행이나 열 단위, 원소 단위 가운데 어디에 작용하느냐에 따라 알맞은 메서드가 다르다.
5. User Guide > Indexing and selecting data > Different choices for indexing(https://pandas.pydata.org/docs/user_guide/indexing.html#different-choices-for-indexing): pandas에서 주로 라벨에 기반해 고르는 .loc과 주로 정수 위치(축의 0부터 길이-1까지)에 기반해 고르는 .iloc이다. 둘 다 불리언 배열로도 쓸 수 있다.
6. Group by: split-apply-combine(https://pandas.pydata.org/docs/user_guide/groupby.html#group-by-split-apply-combine): 데이터를 기준에 따라 그룹으로 나누고 함수를 적용해 결과를 합치는 pandas의 group by 과정에서, 적용 단계에 그룹마다 요약 통계량을 계산하는 연산이다.
7. Time series / date functionality: Overview(https://pandas.pydata.org/docs/user_guide/timeseries.html#overview): pandas가 다루는 네 가지 일반적인 시간 개념으로, 날짜·시각(date times), 시간 차이(time deltas), 기간(time spans), 날짜 오프셋(date offsets)이다.
8. Overview(https://pandas.pydata.org/docs/user_guide/timeseries.html#overview): 시간대를 지원하는 특정 날짜와 시각이다. 스칼라 클래스는 Timestamp, 배열 클래스는 DatetimeIndex이고, pandas 자료형은 datetime64[us] 또는 datetime64[us, tz]이며, to_datetime이나 date_range로 만든다.
9. Overview(https://pandas.pydata.org/docs/user_guide/timeseries.html#overview): 절대적인 시간 길이다. 스칼라 클래스는 Timedelta, 배열 클래스는 TimedeltaIndex이고, pandas 자료형은 timedelta64[us]이며, to_timedelta나 timedelta_range로 만든다.
10. Overview(https://pandas.pydata.org/docs/user_guide/timeseries.html#overview): 한 시점과 그에 딸린 빈도로 정해지는 시간의 폭이다. 스칼라 클래스는 Period, 배열 클래스는 PeriodIndex이고, pandas 자료형은 period[freq]이며, Period나 period_range로 만든다.
11. Overview(https://pandas.pydata.org/docs/user_guide/timeseries.html#overview): 달력 산술을 따르는 상대적인 시간 길이다. 스칼라 클래스는 DateOffset이고 배열 클래스와 pandas 자료형은 없으며, DateOffset으로 만든다.
12. Essential basic functionality, dtypes(https://pandas.pydata.org/docs/user_guide/basics.html#dtypes): pandas의 Series나 DataFrame의 열 하나가 담는 값의 자료형이다. 대부분 NumPy의 dtype(float, int, bool, timedelta64[ns], datetime64[ns] 등)을 쓰고, pandas와 제3자 라이브러리가 NumPy의 형 체계를 넓힌 확장 자료형을 더한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[Series(pandas)]], [[인덱스(pandas)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[리샘플링(pandas)]], [[함수 적용(pandas)]], [[라벨·위치 기반 선택(pandas)]], [[그룹 집계(pandas)]], [[시간 관련 개념(pandas)]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[pandas 자료형]]
