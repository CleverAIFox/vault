---
type: source
created: 2026-12-29
area: ["construction"]
subject: ["ccs/information-systems", "ccs/mathematics-of-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: book
url: https://wesmckinney.com/book/
creator: ["Wes McKinney"]
claim: "Python for Data Analysis는 pandas를 만든 저자가 NumPy와 pandas로 데이터를 불러오고 정리·변환·결합·집계하는 법을 설명한다."
checked: 2026-12-29
---
# Python for Data Analysis 3판(McKinney)

> 한 줄 요약: Python for Data Analysis는 pandas를 만든 저자가 NumPy와 pandas로 데이터를 불러오고 정리·변환·결합·집계하는 법을 설명한다.

## 출처
- Wes McKinney, Python for Data Analysis, 3rd ed., O'Reilly Media, 2022
- 읽은 곳: https://wesmckinney.com/book/numpy-basics.html (4.4), https://wesmckinney.com/book/pandas-basics.html (5.2, 5.3), https://wesmckinney.com/book/data-cleaning.html (7.1~7.3), https://wesmckinney.com/book/data-wrangling.html (8.2), 2026-12-29 (2026-12-29 읽음)
- 무료 공개: 저자가 wesmckinney.com/book에 3판 전체를 「Open Access」 HTML판으로 공개한다(복제는 허용하지 않음).

## 핵심
1. 4.4 Unique and Other Set Logic; Table 4.7 Array set operations(https://wesmckinney.com/book/numpy-basics.html#numpy_algos_sets): 1차원 ndarray에 대해 NumPy가 제공하는 기본 집합 연산이다. 자주 쓰는 numpy.unique는 배열의 고유값을 정렬해 돌려준다.
2. 7.2 Data Transformation, Removing Duplicates(https://wesmckinney.com/book/data-cleaning.html#prep_clean_deduplicate): pandas DataFrame에서 열 값이 앞선 행과 정확히 같은 행(중복 행)을 찾아 걸러 내는 일이다. duplicated 메서드가 행마다 중복 여부를 불리언 Series로 돌려주고, drop_duplicates 메서드가 중복 행을 뺀 DataFrame을 돌려준다. 기본으로는 모든 열을 보고, 일부 열만 골라 중복을 가릴 수도 있다.
3. 8.2 Combining and Merging Datasets(https://wesmckinney.com/book/data-wrangling.html#prep_merge_join): pandas 객체에 담긴 데이터를 합치는 일이다. 하나 이상의 키로 DataFrame의 행을 잇는 pandas.merge(데이터베이스 조인), 객체를 한 축을 따라 이어 쌓는 pandas.concat, 겹치는 데이터를 이어 붙여 한 객체의 결측값을 다른 객체의 값으로 채우는 combine_first가 있다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 5단계, 미룬 키워드).
- [[배열 집합 연산(NumPy)]], [[중복 제거(pandas)]], [[데이터 결합(pandas)]]
