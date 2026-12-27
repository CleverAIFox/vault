---
type: source
created: 2026-12-27
area: [construction]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developers.openai.com/cookbook/articles/gpt-oss/fine-tune-transfomers
creator: ["Edward Beeching", "Quentin Gallouédec", "Lewis Tunstall"]
claim: OpenAI Cookbook은 gpt-oss-20b를 Hugging Face TRL의 SFTTrainer와 LoRA(rank 8, alpha 16)로 다국어 추론 데이터에 미세조정하는 예를 보이며, MXFP4 가중치를 풀어 GPU 한 장에서 학습한다.
checked: 2026-12-27
---
# gpt-oss 미세조정 예제(OpenAI Cookbook)

> 한 줄 요약: gpt-oss-20b를 Hugging Face TRL로 LoRA 미세조정해 여러 언어로 추론하게 만드는 Cookbook 예제.

## 출처
- 저자: Edward Beeching, Quentin Gallouédec, Lewis Tunstall. 제목 「Fine-tuning a Multilingual Reasoner with Hugging Face」. 날짜 표시는 없다.
- 읽은 곳: 쪽 전체(2026-12-27).

## 핵심
1. 모델: gpt-oss-20b. eager attention으로 올리고 MXFP4 가중치를 풀어(dequantize) 학습한다. 120b는 다루지 않는다.
2. 방법: TRL의 `SFTTrainer`로 지도 미세조정, LoRA rank 8·scaling 16. 선형 층과 함께 7·15·23층 전문가의 gate/up·down 투영을 대상으로 한다.
3. 데이터: HuggingFaceH4/Multilingual-Thinking 학습 분할.
4. 설정: 마이크로배치 4, 기울기 누적 4(갱신당 예제 16개), 1 에폭.
5. 하드웨어: bfloat16을 지원하는 CUDA 환경과 「풀어 놓은 가중치와 옵티마이저 상태를 담을 만큼의 메모리」, GPU 한 장. GPU 종류나 GB 숫자는 적지 않는다. 메모리가 모자라면 마이크로배치를 줄이라고 한다.

## 어디에 쓸까
- CleverAIFox/maat ADR-0011(학습 계획): #171은 이 예제가 「H100 80GB 한 장 전제」라고 적었지만, 2026-12-27에 읽은 쪽에는 H100·80GB가 없다. ADR-0011의 그 문장은 출처를 다시 확인해야 한다(확인 필요).
- 미세조정은 CUDA 전제라 24GB Mac에서 그대로 따라 할 수 없다. [[mlx-lm(ml-explore)]]의 LoRA 목록에도 gpt-oss는 없다.
- [[gpt-oss 발표(OpenAI)]]
- #171
