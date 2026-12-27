---
type: source
created: 2026-12-20
area: [quality]
subject: [ccs/mathematics-of-computing]
tags: []
basis: claim
source_kind: preprint
dc_type: Text
access: public
url: https://arxiv.org/abs/2411.00640
claim: 두 모델을 비교할 때는 전체 평균끼리가 아니라 문항별로 짝지은 차이로 통계 추론을 해야 한다.
checked: 2026-12-20
---
# 평가 오차 막대(Miller)

> 한 줄 요약: 평가 점수를 "높은 숫자가 이긴다"로 읽지 말고 표준오차와 짝지은 비교로 읽으라는 Anthropic의 권고.

## 출처
- 저자·기관: Evan Miller, Anthropic
- 연도: 2024(arXiv 2411.00640 v1). 심사 전. 2026-12-26 기준 학회·학술지 게재판을 Crossref와 arXiv에서 못 찾았다.
- 읽은 범위(2026-12-26): 초록과 4절(4.1 짝짓지 않은 분석, 4.2 짝지은 분석). 짝지은 차이로 분산이 줄어드는 식을 4.2절에서 확인했다.

## 핵심
1. 평가 문항은 보이지 않는 문항 모집단에서 뽑은 표본이라 점수에는 오차가 있다.
2. 모델 비교는 문항별 짝지은 차이로 한다. 같은 문항에서 둘이 어떻게 달랐는지가 신호다.
3. 평균 점수 하나로 판정하지 말아야 할 이유의 통계적 근거다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
