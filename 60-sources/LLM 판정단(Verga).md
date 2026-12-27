---
type: source
created: 2026-12-26
area: [quality, testing]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2404.18796
creator: ["Pat Verga", "Sebastian Hofstätter", "Sophia Althammer", "Yixuan Su", "Aleksandra Piktus", "Arkady Arkhangorodsky", "Minjie Xu", "Naomi White", "Patrick Lewis"]
claim: 서로 다른 계열의 작은 판정 모델 셋으로 꾸린 판정단(PoLL)이 GPT-4 한 모델보다 사람 판단과 더 잘 맞고, 자기 계열 편향이 작으며, 비용이 7~8분의 1이다(심사 전).
checked: 2026-12-26
---
# LLM 판정단(Verga)

> 한 줄 요약: GPT-4 판정자 하나 대신 계열이 다른 작은 모델 셋(Command R, Claude 3 Haiku, GPT-3.5)의 판정을 모으면 사람 판단과 더 잘 맞고 자기 계열 편향이 줄어든다는 Cohere 연구진의 심사 전 논문이다.

## 출처
- 저자·기관: Pat Verga 외 8명, Cohere(1쪽)
- 원제: Replacing Judges with Juries: Evaluating LLM Generations with a Panel of Diverse Models
- 실린 곳: arXiv 2404.18796. v1 2024-04-29, v2 2024-05-01(arXiv API). **심사 전.** Crossref 제목 검색과 ACL Anthology 검색에서 게재판을 찾지 못했다(2026-12-26).
- 읽은 곳: 저자가 올린 arXiv PDF(https://arxiv.org/pdf/2404.18796, v2). 게재판이 아니다.
- 읽은 범위: 2026-12-26에 본문 1~5절, 부록 A.1~A.3(표 4~8)을 읽었다. 부록 뒤쪽의 판정 지시문 표(표 9~13)는 첫 두 개만 훑었다. 그림 2~4는 PDF 글자 추출로 읽어서 그림 안의 수치는 보지 못했다. 아래 쪽은 PDF 쪽이다.

## 핵심
1. 판정단(PoLL)은 세 계열(Command R, Haiku, GPT-3.5)의 판정을 투표 함수로 모은다. QA는 참·거짓 판정이라 max 투표, Chatbot Arena Hard는 1~5점이라 평균을 쓴다(3.1절, 3쪽).
2. 단일 홉 QA에서 사람 판단과의 Cohen κ는 PoLL이 NQ 0.763, TQA 0.906, HPQA 0.867이고, GPT-4는 0.627, 0.841, 0.830이다(표 1, 4쪽). Chatbot Arena 순위와의 상관은 PoLL이 Pearson 0.917, Kendall τ 0.778이고 GPT-4는 0.817, 0.667이다(표 2, 4쪽).
3. 자기 계열 편향: GPT-4 판정자는 다른 GPT-4 변형을 실제 4위인데 2위로 매겼다(4.4절, 5쪽). 다중 홉 QA에서 각 모델의 점수가 사람 판단보다 가장 크게 부푼 경우는 그 모델이 자기를 판정할 때였다(4.4절, 그림 4, 5쪽).

## 절별 요약
- 동기(1절, 2쪽): 판정 모델은 자기 출력을 알아보고 편든다고 Panickssery 외(2024)를 인용한다. 큰 모델을 판정자로 쓰면 느리고 비싸다.
- 실험 설정(3.2~3.7절, 3~4쪽): 단일 홉 QA(KILT의 NQ, TriviaQA, HotpotQA), 다중 홉 QA(Bamboogle, HotpotQA), Chatbot Arena Hard 세 설정, 여섯 자료. Mistral 계열은 판정자에 넣지 않고, 어느 판정자와도 계열이 겹치지 않는 비교 대상으로만 썼다(3.2절). 사람 판단은 Cohere 사내 주석자가 참조 답이 생성 답 안에 뜻으로 들어 있는지만 판정했다(3.7절).
- 지시문 민감도(4.3절, 표 3, 4쪽): GPT-4의 NQ κ는 영샷 0.518, 기본 소수 예시 0.627이고, "지나치게 생각하지 말라"는 지시를 넣으면 0.725로 오른다. 같은 지시가 GPT-3.5에는 크게 해롭다(각주 10; 부록 표 4에서 0.729→0.509).
- 편향과 일관성(4.4절, 5쪽): 다중 홉에서 사람 대비 점수 차의 표준편차는 PoLL 2.2로 가장 작고, GPT-3.5가 6.1로 가장 크다.
- 비용(4.5절, 6쪽): 글을 쓸 때 PoLL은 백만 토큰당 입력 $1.25, 출력 $4.25이고 GPT-4 Turbo는 $10, $30이다. 입출력 비율에 따라 7~8배 싸다. 지연 시간은 따로 재지 않았다.
- 한계(5절, 6쪽): 세 가지 판정 설정과 몇 개의 판정자·조합만 봤다. 수학·추론 평가에 통하는지, 판정단을 어떻게 고를지는 뒤 연구로 남긴다.
- 사람 주석 규모(부록 A.3, 표 8, 11쪽): NQ 688건(3인), TriviaQA 316건(1인), HotpotQA 단일 784건(3인), HotpotQA 다중 595건(1인), Bamboogle 750건(1인).

## 내 생각
- 판정단에 Claude 계열(Haiku)이 들어 있다. 계열을 섞어 편향을 상쇄하는 설계이지, 특정 계열을 빼는 설계가 아니다.
- 본문에 유의성 검정이나 신뢰구간이 없다. 표 7의 Arena Hard 점수에만 95% 신뢰구간이 있다(11쪽). κ 차이 일부(TQA 0.906 대 CMD-R 0.902)는 매우 작다.
- 자기 계열 편향의 증거는 Arena Hard 순위 하나(GPT-4 변형 2위 대 4위)와 그림 4의 경향이다. 통제 실험이 아니다.

## 어디에 쓸까
- [[AI 리뷰 층 설계]]: 6번 친족 회피의 근거. GPT-4 판정자가 다른 GPT-4 변형을 실제보다 높게 매긴 예(4.4절).
