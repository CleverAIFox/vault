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
url: https://gemma.ai/models/gemma-4/
creator: ["Google DeepMind"]
claim: Google은 Gemma 4 12B를 4비트(Q4_0)로 올리는 데 GPU·TPU 메모리 약 6.7GB가 든다고 적는다. 적재 부가분 20%를 넣은 값이고, 문맥 창(KV 캐시)과 실행 소프트웨어 몫은 빠져 있다.
checked: 2026-12-27
---
# Gemma 4 모델 개요(Google)

> 한 줄 요약: Gemma 공식 문서의 Gemma 4 개요 쪽. 크기·정밀도별 추론 적재 메모리 표가 있다.

## 출처
- Google DeepMind, Gemma Docs 「Gemma 4 model overview」. 날짜 표시는 없고 바닥글은 「Copyright © 2026 Google DeepMind」다. 옛 주소 https://ai.google.dev/gemma/docs/core 는 이 쪽으로 옮겨진다(301).
- 읽은 곳: 쪽 전체(2026-12-27).

## 핵심
1. 표 1 「Gemma 4 Inference Memory Requirements」(GB):

| 모델 | BF16 | SFP8 | Q4_0 |
| --- | --- | --- | --- |
| Gemma 4 E2B | 11.4 | 5.7 | 2.9 |
| Gemma 4 E4B | 17.9 | 8.9 | 4.5 |
| Gemma 4 12B | 26.7 | 13.4 | 6.7 |
| Gemma 4 26B A4B | 57.7 | 28.8 | 14.4 |
| Gemma 4 31B | 69.9 | 34.9 | 17.5 |

2. 표 설명: 매개변수 수, 양자화 수준, 「20% overhead of loading additional things」을 바탕으로 한 GPU·TPU 메모리 어림이다. 「These numbers may change based on your specific inference tool and environment.」
3. 빠진 것: 표는 정적 가중치를 올리는 메모리만 센다. 실행 소프트웨어와 문맥 창(KV 캐시)에 드는 메모리는 프롬프트와 답의 토큰 수에 따라 더 늘어난다.
4. 26B A4B는 활성 매개변수가 4B여도 260억 개를 모두 올려야 해서 메모리가 크다.

## 어디에 쓸까
- CleverAIFox/ptah ADR-0001(맥북 한 대에서 실행)의 「Gemma 4 12B의 4비트 적재량 6.7GB」. 숫자는 맞다. 다만 GPU·TPU 기준이고 문맥 창 몫이 빠졌다. 참고로 이 Mac의 Ollama에서 gemma4:12b 파일은 7.7GB, 32,768토큰 문맥으로 올렸을 때 12GB로 보였다(2026-12-27, maat#75 채점 중 `ollama list`·`ollama ps`).
- [[Gemma 4 미세조정 안내(Google)]]
- #172
