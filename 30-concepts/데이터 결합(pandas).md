---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["combining datasets(pandas)", "데이터셋 결합(pandas)"]
en_label: "combining and merging datasets (pandas)"
definition: "pandas 객체에 담긴 데이터를 합치는 일이다. 하나 이상의 키로 DataFrame의 행을 잇는 pandas.merge(데이터베이스 조인), 객체를 한 축을 따라 이어 쌓는 pandas.concat, 겹치는 데이터를 이어 붙여 한 객체의 결측값을 다른 객체의 값으로 채우는 combine_first가 있다."
scope_note: "pandas에 한정한다. pandas 사용자 안내서의 'Merge, join, concatenate and compare' 장(https://pandas.pydata.org/docs/user_guide/merging.html)이 같은 함수들을 설명한다."
broader_generic: ["[[프로세스]]"]
related: ["[[조인]]", "[[Series(pandas)]]"]
derives_from: ["[[Python for Data Analysis 3판(McKinney)]]"]
---
# 데이터 결합(pandas)

> 한 줄 요약: pandas에서 여러 데이터를 키나 축으로 합치는 일이다.

## 정의
- pandas 객체에 담긴 데이터를 합치는 일이다. 하나 이상의 키로 DataFrame의 행을 잇는 pandas.merge(데이터베이스 조인), 객체를 한 축을 따라 이어 쌓는 pandas.concat, 겹치는 데이터를 이어 붙여 한 객체의 결측값을 다른 객체의 값으로 채우는 combine_first가 있다. [[Python for Data Analysis 3판(McKinney)]]의 「8.2 Combining and Merging Datasets」 설명에서 정리함(https://wesmckinney.com/book/data-wrangling.html#prep_merge_join).

## 헷갈리는 것·비교
- pandas에 한정한다. pandas 사용자 안내서의 'Merge, join, concatenate and compare' 장(https://pandas.pydata.org/docs/user_guide/merging.html)이 같은 함수들을 설명한다.

## 관계
- 상위(종류): [[프로세스]]. 정의 견줌: 정의가 「…합치는 일이다」로 끝나, 뼈대가 「~하는 일」로 정의된 노트를 모으는 프로세스를 상위어로 둔다.
- 관련: [[조인]]. 자료: 8.2절이 pandas.merge가 데이터베이스 조인 연산을 구현한다고 적는다.
- 관련: [[Series(pandas)]]. 자료: 8.2절이 결합 대상을 pandas 객체(Series, DataFrame)로 둔다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `data-combining`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
