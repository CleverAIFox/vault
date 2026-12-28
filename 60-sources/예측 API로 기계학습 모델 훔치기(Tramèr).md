---
type: source
created: 2026-12-28
area: ["security"]
subject: ["ccs/computing-methodologies", "ccs/security-and-privacy"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: peer-reviewed
url: https://www.usenix.org/conference/usenixsecurity16/technical-sessions/presentation/tramer
creator: ["Florian Tramèr", "Fan Zhang", "Ari Juels", "Michael K. Reiter", "Thomas Ristenpart"]
claim: "예측 API의 블랙박스 질의로 대상 모델과 같은 모델을 학습해 내는 모델 추출 공격을 정의하고 시연한다."
checked: 2026-12-28
---
# 예측 API로 기계학습 모델 훔치기(Tramèr)

> 한 줄 요약: 예측 API의 블랙박스 질의로 대상 모델과 같은 모델을 학습해 내는 모델 추출 공격을 정의하고 시연한다.

## 출처
- USENIX Security 2016, Stealing Machine Learning Models via Prediction APIs
- 읽은 곳: https://www.usenix.org/system/files/conference/usenixsecurity16/sec16_paper_tramer.pdf 전문 (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 3 Model Extraction Attacks(https://www.usenix.org/system/files/conference/usenixsecurity16/sec16_paper_tramer.pdf): 공격자가 어떤 목표 모델 f에 블랙박스 접근을 얻어, f에 가깝게 근사하거나 f와 일치하는 모델 f̂을 학습하려 할 때 생기는 기계학습 공격이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[모델 추출 공격]]
