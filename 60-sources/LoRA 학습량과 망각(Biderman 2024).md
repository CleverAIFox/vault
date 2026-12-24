---
type: source
created: 2026-12-25
area: [methods]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
url: https://arxiv.org/abs/2405.09673
creator: ["Dan Biderman", "Jacob Portes", "Jose Javier Gonzalez Ortiz", "Mansheej Paul", "Philip Greengard", "Connor Jennings", "Daniel King", "Sam Havens", "Vitaliy Chiley", "Jonathan Frankle", "Cody Blakeney", "John P. Cunningham"]
part_of: []
claim: 코드·수학 같은 어려운 분야에서 흔한 rank의 LoRA는 전체 파인튜닝보다 목표 분야를 덜 배우지만, 원래 모델의 다른 능력은 더 잘 지킨다. 계속 사전학습(CPT)보다 지시 미세조정(IFT)에 쓰고, 모든 모듈·높은 rank·α=2r·더 높은 학습률을 권한다.
checked: 2026-12-25
archive:
---
# LoRA 학습량과 망각(Biderman 2024)

> 한 줄 요약: LoRA는 "덜 배우고 덜 잊는다". 새 분야를 깊이 배워야 하면 전체 파인튜닝이 낫고, 원래 능력을 지켜야 하면 LoRA가 낫다.

## 출처
- Dan Biderman 외 11명(Columbia University, Databricks Mosaic Research). "LoRA Learns Less and Forgets Less". *Transactions on Machine Learning Research*(TMLR), 2024-08(PDF 머리말). arXiv 2405.09673 v2(2024-09-20).
- 읽은 방법: 전문을 읽은 보조 에이전트의 보고를 받고 제목·게재처를 원문 추출본에서 확인했다(2026-12-25). 그림 값은 본문과 그림 설명으로만 확인했다.

## 핵심 세 줄
1. 실험(1~3절, 표 1): Llama-2-7B. 코드와 수학 두 분야, 각각 계속 사전학습(CPT, 최대 200억 토큰)과 지시 미세조정(IFT). 전체 파인튜닝 대 LoRA r=16·64·256(모든 모듈, α=2r), 방법마다 학습률을 따로 찾았다.
2. 덜 배운다(4.1절): CPT에서는 모든 설정에서 LoRA가 뒤진다. 코드 CPT 최고 LoRA(r=256)는 200억 토큰에서 0.224로, 전체 파인튜닝이 40억 토큰에서 낸 0.218 수준이다(전체 최고 0.263). IFT에서는 r=256이 전체와 비슷하다(코드 0.498 대 0.497, 수학 0.634 대 0.642).
3. 덜 잊는다(4.2절): 일반 능력 점수(HellaSwag·WinoGrande·ARC-Challenge 평균)가 LoRA에서 더 높게 남는다. 예: 코드 CPT 전체 0.545 대 LoRA r=256 0.617. rank가 높고 오래 학습할수록 더 잊는다.

## 그 밖
- 전체 파인튜닝의 가중치 변화는 흔한 LoRA rank보다 10~100배 높은 rank가 있어야 분산의 90%를 설명한다(4.6절). MLP 모듈이 주의 모듈보다 rank가 높다.
- 권고(4.7절): IFT에 쓴다. 메모리가 되면 모든 모듈에 r=256. α=2r. 학습률은 [1e-5, 5e-4]에서 안정적인 가장 높은 값을 고른다. LoRA의 최적 학습률은 전체 파인튜닝보다 약 한 자릿수 높다.
- 비용(부록 I): 처리량은 약 15% 낮고, 최대 메모리는 작은 배치에서 약 40% 낮다.

## 한계(6절)
- 7B 모델 하나만 봤다.
- rank 분석은 낮은 rank 해가 없다는 증명이 아니라, 전체 파인튜닝이 보통 그런 해를 찾지 않는다는 관찰이다. CPT에서만 했다.

## 내 생각
- maat에서 판정자 모델을 학습시킨다면 "새 지식을 넣기"(법령 전문을 계속 사전학습)는 LoRA의 약한 쪽이고, "답하는 형식 익히기"(구조화 출력, 지시 따르기)는 강한 쪽이다. 법 지식은 학습보다 근거 검색으로 넣는 편이 이 결과와 맞다(추정, 내 정리).
- 학습률 권고는 [[LoRA]] 개념 노트에서 교안의 학습률 설명과 연결한다.

## 어디에 쓸까
- [[LoRA]]
- [[LoRA(Hu 2021)]]
