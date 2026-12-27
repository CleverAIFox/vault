---
type: source
created: 2026-12-25
area: [methods]
subject: [ccs/computing-methodologies]
tags: [company/microsoft]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2106.09685
creator: ["Edward J. Hu", "Yelong Shen", "Phillip Wallis", "Zeyuan Allen-Zhu", "Yuanzhi Li", "Shean Wang", "Lu Wang", "Weizhu Chen"]
claim: 사전학습 가중치는 그대로 두고, 고른 가중치 행렬 옆에 작은 저랭크 행렬 둘(B·A)만 학습해도 전체 파인튜닝과 비슷하거나 더 나은 성능을 내면서 학습할 매개변수를 크게 줄이고 추론 지연을 더하지 않는다.
checked: 2026-12-25
---
# LoRA(Hu)

> 한 줄 요약: 큰 모델을 통째로 다시 학습하지 않고, 가중치 옆에 얇은 "보정판"(저랭크 행렬 B·A)만 붙여 학습한다. GPT-3 175B에서 학습할 매개변수를 약 1만 분의 1로 줄였다.

## 출처
- Edward J. Hu 외 7명(Microsoft). "LoRA: Low-Rank Adaptation of Large Language Models". arXiv 2106.09685 v2(2021-10-16, v1 2021-06-17).
- 실린 판(2026-12-27, 보조 에이전트가 Crossref·학회 쪽으로 확인): ICLR 2022 본 학회 포스터, https://iclr.cc/virtual/2022/poster/6319 . PDF와 arXiv 정보에는 게재처가 없다.
- 읽은 방법: 전문을 읽은 보조 에이전트의 보고를 받아 숫자 몇 개를 원문 추출본에서 다시 확인했다(2026-12-25).

## 핵심
1. 방법(4.1절, 4쪽): 사전학습 가중치 W0(d×k)는 얼린다. 바뀌는 몫 ΔW = BA만 학습한다. B는 d×r, A는 r×k이고 r은 d·k보다 훨씬 작다. 시작할 때 B = 0이라 ΔW = 0이다. ΔWx에 α/r을 곱하고, α는 처음 고른 r 값으로 두고 따로 조정하지 않는다(α 조정은 학습률 조정과 비슷하다고 본다).
2. 줄어드는 양(초록, 4.2절): GPT-3 175B를 Adam으로 전체 파인튜닝할 때보다 학습할 매개변수 약 1만 배, GPU 메모리 약 3배 감소. 학습 VRAM 1.2TB → 350GB, 체크포인트 350GB → 35MB(r=4, Wq·Wv).
3. 추론(4.1절, 표 1): 배포 때 W = W0 + BA를 한 번 계산해 합치므로 추론 지연이 늘지 않는다. 작업을 바꿀 때는 BA를 빼고 다른 B′A′를 더한다. 비교한 어댑터 방식은 GPT-2 medium에서 배치 1일 때 지연이 최대 20.7%·30.3% 늘었다.

## 결과와 분석
- GLUE(RoBERTa, DeBERTa)에서 전체 파인튜닝과 같거나 조금 낫다. RoBERTa-base 평균 87.2 대 86.4(표 2).
- GPT-3 175B, 학습 매개변수 4.7M: WikiSQL 73.4(전체 73.8), MNLI-m 91.7(89.5)(표 4).
- 어디에 붙이나(7.1~7.2절): 주의(attention) 가중치만 적용했고 MLP는 얼렸다. 같은 예산이면 Wq와 Wv에 함께 붙이는 것이 가장 좋았고, 이 데이터에서는 r=1로도 충분했다.
- 7.3절: ΔW는 W에 이미 있지만 강조되지 않던 방향을 키운다.

## 한계(논문이 밝힌 것)
- B·A를 W에 합치면 서로 다른 작업의 입력을 한 번에 묶어 처리하기 어렵다(4.2절).
- 작은 r이 모든 작업에 통하지는 않는다. 예: 사전학습 언어와 작업 언어가 다를 때(각주 6).
- 어느 가중치에 붙일지는 경험칙이다. MLP·LayerNorm·편향은 다루지 않았다(8절).

## 내 생각
- maat 판정자를 로컬 모델로 둔다면(maat ADR-0004), 조문 구조화처럼 좁은 작업을 모델 전체를 바꾸지 않고 작은 보정판으로 학습할 수 있다. 판정자 두 계열 각각에 따로 붙일 수 있다.
- 다만 [[LoRA 학습량과 망각(Biderman)]]은 어려운 새 분야에서는 LoRA가 덜 배운다고 보고한다. 법 문서처럼 사전학습과 먼 분야에서 r을 작게 잡으면 부족할 수 있다(각주 6과 같은 방향).

## 어디에 쓸까
- [[LoRA]]
