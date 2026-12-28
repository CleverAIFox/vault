---
type: source
created: 2026-12-28
area: ["quality", "design"]
subject: ["ccs/human-centered-computing"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/3579605
creator: ["Helena Vasconcelos", "Matthew Jörke", "Madeleine Grunde-McLaughlin", "Tobias Gerstenberg", "Michael S. Bernstein", "Ranjay Krishna"]
claim: "미로 과제 실험 5개(N=731)에서 설명은 과제가 쉬울 때는 과의존을 줄이지 못했지만 과제가 어렵거나 설명이 확인하기 쉬울 때, 그리고 정답 보상이 클 때는 과의존이 줄었으며, 저자는 이를 근거로 과의존이 인지의 피할 수 없는 결과가 아니라 비용과 이득을 따진 전략적 선택이라고 주장한다."
checked: 2026-12-28
---
# 설명이 AI 과의존을 줄이는 조건(Vasconcelos)

> 한 줄 요약: AI 설명이 과의존을 줄이지 못한다는 앞선 결과를, 과제 비용·설명 비용·보상을 바꾸는 실험으로 다시 따져 설명이 과의존을 줄이는 조건을 보인 논문이다.

## 출처
- 서지: Helena Vasconcelos, Matthew Jörke, Madeleine Grunde-McLaughlin, Tobias Gerstenberg, Michael S. Bernstein, Ranjay Krishna, Explanations Can Reduce Overreliance on AI Systems During Decision-Making, Proceedings of the ACM on Human-Computer Interaction 7(CSCW1), Article 129, 38쪽, 2023-04, doi:10.1145/3579605
- 읽은 곳: https://arxiv.org/pdf/2212.06823 (v2, 2023-01-26, 38쪽, 쪽 머리 129:1~, 본문 1~11절 전체. 참고문헌과 부록은 읽지 않음)

## 핵심
1. 정의(4.5절, 129:12): 과의존은 사람이 AI의 틀린 예측을 받아들인 결정의 비율이다(Buçinca 외를 따름). 그림 1(129:2)은 적절한 의존, 과소의존, 과의존을 나눈다.
2. 틀(3절): 사람은 과제에 직접 관여하는 전략(혼자 풀기 또는 AI 확인)과 AI에 의존하는 전략의 비용과 이득을 견주어 고른다고 본다. 예측 1~5를 세운다(3.1절).
3. 연구 1(5절, N=340, 사전 등록): 과제가 어려워지면 예측만 볼 때 과의존이 늘었다(H1a). 쉬운 과제에서는 설명이 과의존을 바꾸지 않았고(H1b), 중간 과제에서는 차이를 찾지 못했으며(H1c는 지지되지 않음), 어려운 과제에서는 강조 설명이 과의존을 줄였다(H1d). 인지 욕구(NFC)와의 상호작용은 지지되지 않았다(H1e, 표 2).
4. 연구 2·3(6~7절): 글로 쓴 경로 설명은 그림 위 강조 설명보다 과의존이 컸다(H2a·H2b, 표 3). 탐색 연구 3에서 AI가 벽을 넘은 지점을 파랗게 드러낸 설명 조건(15명)은 과의존 평균이 0%였다(7.6절). 연구 3은 사전 등록이 없다.
5. 연구 4·5(8~9절): 정답 보상을 미로당 0.01달러에서 0.50달러로 올리면 과의존이 줄었다(H3a, 표 5). 인지 노력 할인(COG-ED) 방식으로 잰 설명의 주관적 효용은 더 어려운 과제와 더 이해하기 쉬운 설명에서 높았다(H4a·H5a, 표 6).
6. 한계(10.4절): 위험이 낮은 미로 과제와 크라우드 작업자만 썼고, 설명은 오류가 없는 이상적 설명이었다. 전문가와 위험이 큰 영역으로 일반화되는지는 모른다고 적는다.

## 주의
- 표 7의 설명문은 쉬운 과제에서 설명이 과의존을 줄였다고 적지만, 표 본문과 H1b 결과는 차이 없음이다. 이 노트는 표 본문과 5.6절을 따른다.
- 연구 4는 사전 등록에 없던 블록 설계를 썼다(각주 4).
- ACM 게재판과 글자 단위로 대조하지 않았다. [[인지 강제 함수와 AI 과의존(Buçinca)]]도 함께 본다.

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#50, AI 의견과 사람 판단의 순서·비교 화면)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
