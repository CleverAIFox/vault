---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["pandas dtypes", "자료형(pandas)"]
en_label: "pandas dtypes"
definition: "pandas의 Series나 DataFrame의 열 하나가 담는 값의 자료형이다. 대부분 NumPy의 dtype(float, int, bool, timedelta64[ns], datetime64[ns] 등)을 쓰고, pandas와 제3자 라이브러리가 NumPy의 형 체계를 넓힌 확장 자료형을 더한다."
scope_note: "같은 절 표가 pandas 확장 자료형(시간대 있는 날짜·시각, 범주형, 기간, 희소, 구간, 널 허용 정수·실수, 문자열, NA 있는 불리언 등)을 나열한다. 확장형이 생긴 까닭(정수·불리언의 결측 처리, 문자열 메모리 등)은 Python for Data Analysis 3판 7.3절이 설명한다."
broader_generic: ["[[자료형]]"]
related: ["[[자료형 객체(NumPy)]]", "[[Series(pandas)]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# pandas 자료형

> 한 줄 요약: pandas 열이 담는 값의 자료형으로, NumPy dtype에 pandas 확장형을 더한 것이다.

## 정의
- pandas의 Series나 DataFrame의 열 하나가 담는 값의 자료형이다. 대부분 NumPy의 dtype(float, int, bool, timedelta64[ns], datetime64[ns] 등)을 쓰고, pandas와 제3자 라이브러리가 NumPy의 형 체계를 넓힌 확장 자료형을 더한다. [[pandas 문서(pandas)]]의 「Essential basic functionality, dtypes」 설명에서 정리함(https://pandas.pydata.org/docs/user_guide/basics.html#dtypes).

## 헷갈리는 것·비교
- 같은 절 표가 pandas 확장 자료형(시간대 있는 날짜·시각, 범주형, 기간, 희소, 구간, 널 허용 정수·실수, 문자열, NA 있는 불리언 등)을 나열한다. 확장형이 생긴 까닭(정수·불리언의 결측 처리, 문자열 메모리 등)은 Python for Data Analysis 3판 7.3절이 설명한다.

## 관계
- 상위(종류): [[자료형]]. 정의 견줌: 정의가 「…값의 자료형이다」로 끝난다.
- 관련: [[자료형 객체(NumPy)]]. 자료: dtypes 절이 pandas가 대부분 NumPy의 dtype을 쓴다고 적는다.
- 관련: [[Series(pandas)]]. 자료: dtypes 절이 자료형의 단위를 Series나 DataFrame의 열 하나로 둔다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `pandas-dtype`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
