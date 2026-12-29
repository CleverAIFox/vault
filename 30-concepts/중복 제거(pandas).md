---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
en_label: "removing duplicates (pandas)"
definition: "pandas DataFrame에서 열 값이 앞선 행과 정확히 같은 행(중복 행)을 찾아 걸러 내는 일이다. duplicated 메서드가 행마다 중복 여부를 불리언 Series로 돌려주고, drop_duplicates 메서드가 중복 행을 뺀 DataFrame을 돌려준다. 기본으로는 모든 열을 보고, 일부 열만 골라 중복을 가릴 수도 있다."
scope_note: "pandas에 한정한다. SQL의 [[DISTINCT 절]], Python의 [[집합(Python)]]은 다른 제품의 수단이라 이 노트에 묶지 않는다."
broader_generic: ["[[프로세스]]"]
derives_from: ["[[Python for Data Analysis 3판(McKinney)]]"]
---
# 중복 제거(pandas)

> 한 줄 요약: DataFrame에서 앞 행과 똑같은 행을 지우는 일이다.

## 정의
- pandas DataFrame에서 열 값이 앞선 행과 정확히 같은 행(중복 행)을 찾아 걸러 내는 일이다. duplicated 메서드가 행마다 중복 여부를 불리언 Series로 돌려주고, drop_duplicates 메서드가 중복 행을 뺀 DataFrame을 돌려준다. 기본으로는 모든 열을 보고, 일부 열만 골라 중복을 가릴 수도 있다. [[Python for Data Analysis 3판(McKinney)]]의 「7.2 Data Transformation, Removing Duplicates」 설명에서 정리함(https://wesmckinney.com/book/data-cleaning.html#prep_clean_deduplicate).

## 헷갈리는 것·비교
- pandas에 한정한다. SQL의 [[DISTINCT 절]], Python의 [[집합(Python)]]은 다른 제품의 수단이라 이 노트에 묶지 않는다.

## 관계
- 상위(종류): [[프로세스]]. 정의 견줌: 정의가 「…걸러 내는 일이다」로 끝나, 뼈대가 「~하는 일」로 정의된 노트를 모으는 프로세스를 상위어로 둔다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `deduplication`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
