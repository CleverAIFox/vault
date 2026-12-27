---
type: source
created: 2026-12-25
area: [construction]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: vendor
url: https://openai.com/index/introducing-gpt-oss/
creator: ["OpenAI"]
claim: OpenAI의 gpt-oss-20b는 Apache 2.0 라이선스의 오픈 가중치 모델이고 16GB 메모리에서 돌릴 수 있다.
checked: 2026-12-25
---
# gpt-oss 발표(OpenAI)

> 한 줄 요약: OpenAI가 2025-08-05에 낸 오픈 가중치 추론 모델 두 개(gpt-oss-120b, gpt-oss-20b). Apache 2.0이고, 20b는 16GB 메모리에서 돈다.

## 출처
- OpenAI, *Introducing gpt-oss*, 2025-08-05(페이지에 표시). 2026-12-25에 페이지를 직접 읽음.
- Hugging Face 모델 카드 openai/gpt-oss-20b(README.md, LICENSE, USAGE_POLICY), openai/gpt-oss-120b. Hugging Face API로 라이선스와 저장소 생성일(2025-08-04) 확인.
- 기술 모델 카드: arXiv 2508.10925(README에서 링크. 본문은 읽지 않음).

## 핵심
1. 크기: gpt-oss-120b는 전체 117B·토큰당 활성 5.1B, gpt-oss-20b는 전체 21B·활성 3.6B인 전문가 혼합(MoE) 모델이다. 문맥 길이는 둘 다 128k(발표문의 표).
2. 실행: MoE 가중치를 MXFP4로 양자화해 내놓아 120b는 80GB GPU 한 장, 20b는 16GB 메모리에서 돈다(발표문 Availability 절, README).
3. 라이선스: Apache 2.0(README 머리 정보, 발표문). 저장소에 USAGE_POLICY 파일이 따로 있어, 쓰는 사람이 관련 법을 지키기로 동의한다고 적는다.
4. 미세조정(모델 카드, 2026-12-27 다시 읽음): 「This smaller model `gpt-oss-20b` can be fine-tuned on consumer hardware, whereas the larger `gpt-oss-120b` can be fine-tuned on a single H100 node.」 어떤 소비자용 장비인지, 메모리가 얼마인지는 적지 않는다. 실제 예는 [[gpt-oss 미세조정 예제(OpenAI Cookbook)]]에 있고, 그 예제는 CUDA GPU 한 장을 쓴다.

## 절별 요약
| 항목 | 내용 | 어디서 |
| --- | --- | --- |
| 학습 데이터 | 주로 영어, 텍스트만. STEM·코딩·일반 지식 위주 | 발표문 Pre-training 절 |
| 입력 형식 | harmony 응답 형식으로만 써야 제대로 동작한다 | README |
| 추론 강도 | low / medium / high로 조절 | README Highlights |
| 사고 과정 | 전체 chain-of-thought를 보여 주지만 최종 사용자에게 보일 용도는 아니다 | README Highlights |
| Bedrock | 도쿄 등에서 In-Region 제공, 서울은 없음 | [[Bedrock 리전별 모델 제공(AWS)]] |

## 내 생각
- maat 판정자 후보로 쓰기 좋은 점: 제작사(OpenAI)가 Claude와 다른 계열이고, 20b는 노트북에서 돌릴 수 있고, Apache 2.0이라 사용 제약이 적다.
- 걸리는 점: 학습 데이터가 주로 영어라 한국어 법 문장 판단 성능은 따로 재야 한다(추정). [[AI 리뷰 층 설계]]의 통과 기준으로 잰다.

## 어디에 쓸까
- [[AI 리뷰 층 설계]]
- [[maat 판단 보류와 재시도 정책]]
- [[Bedrock 리전별 모델 제공(AWS)]]
- CleverAIFox/maat ADR-0011(학습 계획)의 gpt-oss 미세조정(#171)
