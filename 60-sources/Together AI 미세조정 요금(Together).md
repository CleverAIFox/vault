---
type: source
created: 2026-12-27
area: [operations]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Service
access: public
basis: claim
source_kind: vendor
url: https://www.together.ai/pricing
creator: ["Together AI"]
claim: Together AI는 미세조정을 학습 토큰 100만 개당 값으로 받고 모델마다 최소 요금이 있으며, gpt-oss-20B 지도 미세조정은 100만 토큰당 0.40달러(최소 4달러)로 적혀 있다.
checked: 2026-12-27
---
# Together AI 미세조정 요금(Together)

> 한 줄 요약: Together AI 요금 쪽의 미세조정 표. 모델 이름마다 100만 토큰당 지도 미세조정(SFT)·DPO 값과 작업당 최소 요금을 적는다.

## 출처
- 저자·기관: Together AI 「Pricing」 쪽. 날짜 표시는 없다.
- 읽은 곳: 쪽 전체(2026-12-27). 요금은 바뀔 수 있으니 쓸 때 다시 본다.

## 핵심
1. 미세조정 종류로 「LoRA fine-tuning」과 「Full fine-tuning」을 든다. 값은 100만 토큰당이고 열은 지도 미세조정·DPO·최소 요금이다. 「Each job is subject to the minimum charge shown for its model.」
2. 받은 본문에는 같은 열의 표가 둘 있는데, 어느 표가 LoRA이고 어느 표가 전체 미세조정인지 표시가 없다(확인 필요). 아래에 그대로 옮긴다.
3. 첫째 표(SFT / DPO / 최소, 달러):

| 모델 | SFT | DPO | 최소 |
| --- | --- | --- | --- |
| gpt-oss-120B | 2.50 | 6.25 | 6.00 |
| gpt-oss-20B | 0.40 | 1.00 | 4.00 |
| Gemma 4 26B A4B | 1.05 | 2.62 | 4.00 |
| Gemma 4 31B | 1.05 | 2.62 | 4.00 |
| Gemma 4 31B VLM | 1.05 | 2.62 | 4.00 |
| Llama 3.1 8B | 0.34 | 0.84 | 4.00 |
| Llama 3.3 70B | 2.03 | 5.08 | 4.00 |

4. 둘째 표: Gemma 4 31B·31B VLM 1.16/2.88/4.00, Llama 3.3 70B 2.24/5.60/4.00, Llama 3.1 8B 0.38/0.94/4.00. gpt-oss는 이 표에 없다.
5. Gemma 4 12B는 어느 표에도 없다.

## 어디에 쓸까
- CleverAIFox/maat ADR-0011(학습 계획)의 클라우드 학습 비용. maat가 쓰는 Gemma 4 12B는 목록에 없어, Together로 튜닝하려면 다른 크기(26B A4B, 31B)를 골라야 한다.
- [[EC2 G6e 인스턴스(AWS)]]
- #171
