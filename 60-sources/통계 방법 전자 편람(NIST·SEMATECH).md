---
type: source
created: 2026-12-28
area: ["math", "methods"]
subject: ["ccs/mathematics-of-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://www.itl.nist.gov/div898/handbook/
creator: ["NIST", "SEMATECH"]
claim: "통계 방법을 설명하는 NIST·SEMATECH의 전자 편람이다."
checked: 2026-12-30
---
# 통계 방법 전자 편람(NIST·SEMATECH)

> 한 줄 요약: 통계 방법을 설명하는 NIST·SEMATECH의 전자 편람이다.

## 출처
- NIST/SEMATECH e-Handbook of Statistical Methods, 6.4.2.1
- 읽은 곳: https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc421.htm (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)
- 더 읽은 곳: 7.2.4.1. Confidence intervals https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm 전체(2026-12-30, vault#266)

## 핵심
1. 6.4.2.1. Single Moving Average(https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc421.htm): 과거 데이터의 연속된 작은 묶음마다 평균을 계산하되, 한 기간씩 나아가며 맨 앞의 수를 빼고 다음 평균을 계산해 이어 가는 평활화 과정이다.
2. 1.1.1. What is EDA?(https://www.itl.nist.gov/div898/handbook/eda/section1/eda11.htm): 데이터 세트에 대한 통찰을 최대로 얻고, 숨은 구조를 드러내고, 중요한 변수를 뽑고, 이상치와 이상을 찾고, 밑에 깔린 가정을 시험하고, 간결한 모델을 세우고, 최적 요인 설정을 정하려고 여러 기법(주로 그래프)을 쓰는 데이터 분석의 접근법이자 철학이다.
3. 7.1.4. What are confidence intervals?(https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm): 표본 통계량이 모집단 값을 얼마나 잘 추정하는지의 문제를 다루려고, 관심 있는 모집단 모수를 담고 있을 가능성이 높은 값의 범위를 주는 것이다.
4. 7.2.4.1. Confidence intervals(https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm): 비율의 신뢰구간으로 Wilson 방법을 주고, z_{α/2}를 z_α로 바꾸면 한쪽 구간이 된다고 한다. 결함 수나 표본 크기가 아주 작으면 정규 근사가 부정확할 수 있어 이항분포에 기댄 정확한 방법을 준다. 표본 N개에서 결함 N_d개일 때, k = 0부터 N_d까지의 이항 확률의 합이 α/2가 되는 p_U가 두쪽 100(1-α)% 구간의 위끝이다(Exact Intervals for Small Numbers of Failures and/or Small Sample Sizes). 이 절은 「3/n」 규칙을 적지 않는다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[이동 평균]], [[탐색적 데이터 분석]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[신뢰구간]]
- 결함 0개일 때의 정확한 이항 상한 계산의 근거(vault#266): [[Statistical Rules of Thumb 2판 표본 크기 장(van Belle)]]의 내 계산
