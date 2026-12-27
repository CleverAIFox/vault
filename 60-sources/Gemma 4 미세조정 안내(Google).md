---
type: source
created: 2026-12-27
area: [construction]
subject: [ccs/computing-methodologies]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://gemma.ai/tuning/
creator: ["Google DeepMind"]
claim: Gemma 4 12B를 2,048토큰 길이로 미세조정할 때 GPU 메모리 최고치는 QLoRA 약 11GB, 전체 미세조정 약 80GB다.
checked: 2026-12-27
---
# Gemma 4 미세조정 안내(Google)

> 한 줄 요약: Gemma 공식 문서의 미세조정 개요. Gemma 4 다섯 모델의 QLoRA·전체 미세조정 메모리 최고치 표와 쓸 수 있는 학습 도구를 적는다.

## 출처
- 저자·기관: Google DeepMind, Gemma Docs 「Fine-tune Gemma 4 models」(쪽 제목 「Fine-tuning overview」). 날짜 표시는 없고 바닥글은 「Copyright © 2026 Google DeepMind」다.
- 읽은 곳: 쪽 전체(2026-12-27).

## 핵심
1. 메모리 표는 Gemma 4 다섯 모델의 GPU 메모리(VRAM) 최고치이고, 시퀀스 길이 2,048토큰 기준이다.

| 모델 | 매개변수 | QLoRA | 전체 미세조정 |
| --- | --- | --- | --- |
| Gemma 4 E2B | 유효 2B | 약 7GB | 약 32GB |
| Gemma 4 E4B | 유효 4B | 약 9GB | 약 42GB |
| Gemma 4 12B | 12B | 약 11GB | 약 80GB |
| Gemma 4 26B A4B | 26B(활성 4B) | 약 21GB | 약 160GB |
| Gemma 4 31B | 31B | 약 22GB | 약 200GB |

2. 일반 LoRA 열은 없다. LoRA는 QLoRA와 같은 어댑터 방식이고 기본 가중치를 양자화하지 않는 것이라고만 적는다.
3. 메모리 셈: 가중치는 bfloat16에서 매개변수당 2바이트, 기울기도 2바이트, 옵티마이저 상태는 8비트 옵티마이저면 2바이트, 32비트면 8바이트다. 활성값은 숫자 없이 따로 설명한다.
4. 학습 도구(5절): Hugging Face TRL, Unsloth, Axolotl, Google Cloud Vertex AI, GKE.
5. Apple silicon이나 MLX로 미세조정하는 방법은 본문에 없다. MLX는 실행(배포) 쪽 목차에만 있다.

## 어디에 쓸까
- CleverAIFox/maat ADR-0011(학습 계획): 24GB Mac에서 12B를 QLoRA로 튜닝할 수 있는지, 전체 미세조정은 클라우드가 필요한지 따질 때. 이 표는 NVIDIA GPU 기준이라 Apple silicon(통합 메모리)에서 같은 숫자가 나오는지는 확인 필요.
- [[mlx-lm(ml-explore)]]
- #171
