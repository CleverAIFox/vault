---
type: source
created: 2026-12-24
area: [quality, methods]
subject: [ccs/mathematics-of-computing]
tags: []
dc_type: Text
access: public
basis: claim
url: https://www.asc.upenn.edu/sites/default/files/2021-03/Answering%20the%20Call%20for%20a%20Standard%20Reliability%20Measure%20for%20Coding%20Data.pdf
creator: ["Andrew F. Hayes", "Klaus Krippendorff"]
part_of: []
claim: 코딩 자료의 신뢰도 표준 척도로 Krippendorff α를 제안하고 SPSS·SAS 매크로(KALPHA)와 부트스트랩 신뢰구간을 내놓는다. 이 논문은 .800·.667을 권고 기준으로 제시하지 않는다.
checked: 2026-12-24
archive:
---
# α 신뢰도 표준 제안(Hayes·Krippendorff 2007)

> 한 줄 요약: 일치도 지표 가운데 Krippendorff α를 표준으로 쓰자는 논문. 흔히 이 논문에서 왔다고 하는 ".800 이상, 잠정 결론은 .667 이상" 기준은 이 논문에 없다. 그 기준의 1차 출처는 [[내용분석 신뢰도 오해와 권고(Krippendorff 2004)]]다.

## 출처
- 저자·기관: Andrew F. Hayes(Ohio State University), Klaus Krippendorff(University of Pennsylvania, Annenberg School). Answering the Call for a Standard Reliability Measure for Coding Data. Communication Methods and Measures 1(1): 77-89, 2007. 확인한 것은 Annenberg School이 올린 원고 PDF다.

## 핵심 세 줄
1. 좋은 신뢰도 지표의 조건 다섯 가지를 세우고 백분율 일치, Scott π, Cohen κ, Fleiss K, Cronbach α 등을 그 조건으로 비판한다.
2. Krippendorff α는 코더 수, 척도(명목·순서·구간·비율), 빠진 값에 상관없이 쓸 수 있어 표준으로 제안한다.
3. 매크로 KALPHA는 부트스트랩으로 α의 신뢰구간과, 참 α가 최소 기준 α_min보다 낮을 확률 q를 낸다.

## 절별 요약
- 예시 분석: 순서 척도 α = .7598, 95% 신뢰구간 .7078–.8078. α_min을 0.9, 0.8, 0.7, 0.67, 0.6, 0.5로 바꿔 가며 q를 보인다. "연구 문제가 α_min = 0.800 아래를 허용하지 않는다면 이 자료는 심각한 문제"라고 쓴다. α_min은 연구자가 정하는 값으로 다룰 뿐 권고 기준으로 제시하지 않는다.
- 각주 3: 우연 수준이라는 귀무가설 검정은 의미가 없다. 물어야 할 것은 완전한 신뢰도에서 얼마나 벗어났는가다.

## 내 생각
- 기준값을 인용할 때 이 논문을 쓰면 틀린 인용이 된다. 기준은 2004년 논문을 인용하고, 이 논문은 "α를 왜 쓰는가"와 "신뢰구간으로 기준 통과를 판단하는 법"의 근거로만 쓴다.
- 점추정이 기준을 넘어도 신뢰구간 아래 끝이 기준 밑이면 통과로 보지 않는 편이 안전하다. q를 함께 보고한다.

## 어디에 쓸까
- [[라벨링 작업 순서]]
- [[내용분석 신뢰도 오해와 권고(Krippendorff 2004)]]
