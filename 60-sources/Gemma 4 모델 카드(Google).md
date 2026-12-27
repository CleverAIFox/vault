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
url: https://gemma.ai/models/gemma-4/model-card/
creator: ["Google DeepMind"]
claim: Google은 Gemma 4를 모든 용도에서 temperature 1.0, top_p 0.95, top_k 64로 표본 추출하라고 권하고, 생각 모드는 시스템 프롬프트 맨 앞의 <|think|> 토큰으로 켠다.
checked: 2026-12-27
---
# Gemma 4 모델 카드(Google)

> 한 줄 요약: Gemma 4 모델 카드. 권장 표본 추출 설정과 생각 모드 켜는 법, 크기, 문맥 길이, 사용 허가를 적는다.

## 출처
- Google DeepMind, Gemma Docs 「Gemma 4 model card」. 날짜 표시는 없고 바닥글은 「Copyright © 2026 Google DeepMind」다. 인용 정보는 Gemma 4 Technical Report(arXiv 2607.02770, 2026)를 든다.
- 옛 주소 https://ai.google.dev/gemma/docs/core/model_card_4 는 이 쪽으로 옮겨진다(301).
- 읽은 곳: 쪽 전체(2026-12-27).

## 핵심
1. 「1. Sampling Parameters」: 「모든 용도에 걸쳐」 temperature 1.0, top_p 0.95, top_k 64를 쓰라고 한다. 생각 모드를 켰을 때와 껐을 때를 나누지 않는다.
2. 「2. Thinking Mode Configuration」: 시스템 프롬프트 맨 앞에 `<|think|>` 토큰을 넣으면 생각을 켜고, 빼면 끈다. 켜면 `<|channel>thought` 뒤에 생각을, `<channel|>` 뒤에 답을 낸다. 끄더라도 E2B·E4B를 뺀 모델은 빈 생각 블록을 먼저 낸다.
3. 여러 차례 대화에서는 이전 답의 생각을 빼고 최종 답만 넣는다. 도구 호출 차례는 예외다.
4. 크기: E2B, E4B, 12B, 26B A4B(전문가 혼합, 전체 25.2B 가운데 3.8B 활성), 31B. 문맥은 E2B·E4B 128K, 나머지 256K 토큰. 사용 허가는 Apache 2.0.

## 어디에 쓸까
- CleverAIFox/dotfiles ADR-0004(Hermes 자료 탐색 범위 한정)의 「권장 설정」. 그 ADR의 temperature 0 시험과 견줄 기준이다. 권장값이 무한 반복을 막는다는 말은 이 쪽에 없다.
- [[Gemma 4 모델 개요(Google)]]
- [[로컬 AI가 생각을 끝없이 되풀이함]]
- #178
