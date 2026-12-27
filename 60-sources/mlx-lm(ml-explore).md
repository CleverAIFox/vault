---
type: source
created: 2026-12-27
area: [construction]
subject: [ccs/computing-methodologies]
tags: [company/apple]
dc_type: Software
access: public
basis: claim
source_kind: official-docs
url: https://github.com/ml-explore/mlx-lm
creator: ["ml-explore"]
claim: mlx-lm은 Apple silicon에서 MLX로 언어 모델을 돌리고 미세조정하는 MIT 라이선스 파이썬 패키지이고, 양자화한 모델을 주면 QLoRA로 학습한다. 모델 코드에 gemma4 폴더가 있다.
checked: 2026-12-27
---
# mlx-lm(ml-explore)

> 한 줄 요약: Apple silicon에서 MLX로 언어 모델을 생성·미세조정하는 패키지. LoRA·DoRA·전체 미세조정과 QLoRA를 지원한다.

## 출처
- 저자·기관: GitHub 조직 ml-explore의 저장소 mlx-lm. MIT 라이선스.
- 읽은 곳(2026-12-27): README, `mlx_lm/LORA.md`, `mlx_lm/models` 폴더 목록. 최근 커밋 날짜는 읽은 쪽에 보이지 않았다.
- 태그 company/apple은 MLX가 Apple의 머신러닝 연구 쪽에서 낸 것이라 붙였다. 읽은 쪽에 「Apple」이 소유자로 적혀 있지는 않다(확인 필요).

## 핵심
1. README: 「MLX LM is a Python package for generating text and fine-tuning large language models on Apple silicon with MLX.」 설치는 `pip install mlx-lm`, 학습은 `pip install "mlx-lm[train]"`.
2. 모델 코드: `mlx_lm/models`에 gemma, gemma2, gemma3, gemma3_text, gemma3n, gemma4, gemma4_text 폴더가 있다. 목록은 phimoe까지만 보였다.
3. LORA.md의 LoRA 지원 모델 계열: Mistral, Llama, Phi2, Mixtral, Qwen2, Gemma, OLMo, MiniCPM, InternLM2. Gemma 4를 따로 적지는 않는다. gpt-oss는 목록에 없다.
4. 미세조정 종류: `lora`(기본), `dora`, `full`. `--model`이 양자화한 모델이면 QLoRA로 학습한다.
5. 메모리 줄이기: QLoRA, `--batch-size` 줄이기(기본 4)와 `--grad-accumulation-steps`, `--num-layers` 줄이기(기본 16), 긴 예제 자르기, `--grad-checkpoint`.
6. 명령: `mlx_lm.lora --model <모델> --train --data <데이터> --iters 600`. 평가는 `--test`, 어댑터 합치기는 `mlx_lm.fuse`.

## 어디에 쓸까
- CleverAIFox/maat ADR-0011(학습 계획): 24GB Mac에서 Gemma 4를 QLoRA로 튜닝하는 길. gemma4 모델 코드는 있으나 LORA.md 목록이 Gemma 4를 따로 확인해 주지 않으므로, 실제로 학습되는지는 돌려 봐야 안다(확인 필요).
- [[Gemma 4 미세조정 안내(Google)]]
- #171
