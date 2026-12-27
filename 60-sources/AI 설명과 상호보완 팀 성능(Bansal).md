---
type: source
created: 2026-12-26
area: [quality, design]
subject: [ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2006.14779
creator: ["Gagan Bansal", "Tongshuang Wu", "Joyce Zhou", "Raymond Fok", "Besmira Nushi", "Ece Kamar", "Marco Tulio Ribeiro", "Daniel S. Weld"]
claim: 사람과 정확도가 비슷한 AI의 추천과 확신도를 보여 주면 사람+AI 팀이 어느 한쪽보다 나았지만, 설명을 더해도 확신도만 보여 준 것보다 유의하게 나아지지 않았고, 설명은 AI가 맞든 틀리든 추천을 받아들일 가능성을 높였다.
checked: 2026-12-26
---
# AI 설명과 상호보완 팀 성능(Bansal)

> 한 줄 요약: 사람과 AI의 정확도를 비슷하게 맞춘 뒤, AI 설명이 팀을 "둘 중 누구보다 낫게" 만드는지 본 크라우드 실험 논문이다. 답은 아니었다.

## 출처
- 저자: Gagan Bansal, Tongshuang Wu, Joyce Zhou, Raymond Fok(University of Washington), Besmira Nushi, Ece Kamar, Marco Tulio Ribeiro(Microsoft Research), Daniel S. Weld(University of Washington, Allen Institute for AI)
- 원제: Does the Whole Exceed its Parts? The Effect of AI Explanations on Complementary Team Performance
- 실린 곳: CHI '21(Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems), 1–16쪽, 2021. DOI 10.1145/3411764.3445717(Crossref로 확인).
- 읽은 곳: arXiv 2006.14779v3(2021-01-12, 저자가 올린 판, 16쪽) 본문 1~7절 전체(2026-12-26). 첫 쪽에 CHI '21 저작권 표기와 DOI가 있다. 본문이 "details in Appendix"라 한 부록(설명기 비교 연구)은 이 판에 없어 읽지 못했다. 쪽은 arXiv PDF 쪽이다.

## 핵심
1. 앞선 연구(표 1, 4쪽)는 설명이 팀 정확도를 높인다고 보였지만, 모두 AI 혼자가 팀보다 나은 경우였다(예: 기만 리뷰 판별 사람 51.1%, AI 87.0%, 팀 74.6%). 사람을 빼는 편이 더 나았다.
2. 이 연구는 AI 정확도를 사람과 비슷하게 맞췄다(감성 분석 Beer·Amzbook에서 AI 84%, 사전 파일럿에서 잰 사람 87%·85%. LSAT에서 AI 65%, 파일럿의 사람 67%)(4.2절, 5~6쪽). 세 과제 모두에서 추천과 확신도만 보여 준 Team(Conf)이 상호보완 성능을 냈다. Beer에서 팀 0.89, AI 0.84, 사람 0.82(5.1절, 7쪽).
3. 설명을 더한 어느 조건도 확신도만 보여 준 기준선보다 유의하게 낫지 않았다. Beer에서 Team(Conf) 0.89 대 Team(Explain-Top-1, AI) 0.88, z=-1.18, p=.24(5.1절, 7쪽). 전문가가 쓴 설명도 마찬가지였다.
4. 설명은 AI가 맞을 때 정확도를 높이고 틀릴 때 낮춰, 순 효과가 작았다. 저자는 설명이 "적절한 의존"이 아니라 맹목적 신뢰를 늘렸다고 쓴다(그림 4B, 5.1절, 6.2절, 8·12쪽).
5. 실험은 1,626명(초록과 1절의 수)이다. 결론 절은 "more than 1,500"이라 적는다.

## 절별 요약
- 적응형 설명(3.3절): AI 확신도가 기준(중앙값, Beer 89.2%, Amzbook 88.9%) 아래면 두 번째 후보도 설명한다. 사람과 AI의 일치율은 바라는 쪽으로 움직였지만 팀 정확도는 유의하게 오르지 않았다(그림 5).
- 참가자 전략(5.3절, 표 3): 409개 응답 중 AI를 먼저 본 뒤 판단 47%, 스스로 판단한 뒤 확인 25%, 대개 무시 22%, 대개 따름 6%. 확신도를 쓴 90명 가운데 27%는 명시적 기준값(대개 80~100)을 두었다. 스스로 확신이 없을 때 AI를 따랐다는 사람이 13%였다.
- 한계(6.1절): 정확도 한 차원만 봤다. 크라우드에 맞는 과제(문장 분류, 질의응답)라 의료 진단 같은 고위험·전문가 영역으로 일반화되지 않을 수 있다. 사용자 전문성은 다루지 않았다.
- 시점(6.3절): 모든 조건이 사람이 풀기 전에 AI 예측과 설명을 보여 줬다. 이것이 닻 내림 효과를 부를 수 있다고 보고, 사람이 먼저 답한 뒤 AI를 보이는 방식을 Green·Chen의 Update·Feedback 방법과 대응시킨다.
- 오류의 겹침(6.3절): 정확도가 비슷해도 사람과 AI의 실수가 겹치면 서로 고쳐 주지 못한다. Amzbook에서 AI 오류가 사람 오류와 더 겹쳤고 이득이 작았다.

## 내 생각
- 사람 검토 단계에 AI 판단 이유를 붙여 보여 주는 것은 그 자체로 검토 품질을 높인다고 볼 수 없다. 이 논문에서는 설명이 사람을 설득하는 쪽으로 작용했다.
- maat의 확신 정도(높음·중간·낮음)는 이 논문의 확신도 표시에 가깝다. 이 논문에서 확신도만으로도 상호보완 성능이 나왔지만, 확신도는 모델이 보정돼 있다는 전제(isotonic 회귀로 보정)에서였다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]: 1-2절 AI 의견(확신 정도와 이유). 이유를 붙인 의견이 사람의 L3 결정을 AI 쪽으로 끌 수 있다(5.1절, 그림 4B). 1-2절의 "L3 결정과 AI 의견이 맞았는지 따로 기록"으로 확인할 수 있다.
- [[AI 리뷰 층 설계]]: 판정 이유를 한 줄로 쓰게 하는 3번 결정. 이유가 사람의 판단을 대신하지 않게 볼 근거다.
