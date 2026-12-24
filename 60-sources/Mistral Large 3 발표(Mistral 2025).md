---
type: source
created: 2026-12-25
area: [construction]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
url: https://mistral.ai/news/mistral-3
creator: ["Mistral AI"]
part_of: []
claim: Mistral Large 3는 전체 675B·활성 41B의 전문가 혼합 모델이고 Apache 2.0 오픈 가중치로 나왔지만, 노트북에서 돌릴 크기는 아니다.
checked: 2026-12-25
archive:
---
# Mistral Large 3 발표(Mistral 2025)

> 한 줄 요약: Mistral AI가 2025-12-02에 Mistral 3 계열을 내면서 공개한 가장 큰 모델. Apache 2.0 오픈 가중치이고, 작은 Ministral 3(14B, 8B, 3B)도 함께 나왔다.

## 출처
- Mistral AI, *Introducing Mistral 3*, December 2, 2025(페이지에 표시). 2026-12-25에 페이지를 직접 읽음. 따로 된 "Mistral Large 3" 발표 주소(mistral.ai/news/mistral-large-3)는 404다.
- Hugging Face mistralai/Mistral-Large-3-675B-Instruct-2512: API로 라이선스 apache-2.0 확인. Base, NVFP4, BF16 판도 저장소가 있다.

## 핵심 세 줄
1. Mistral Large 3는 토큰당 활성 41B, 전체 675B의 희소 전문가 혼합(MoE) 모델이다. Mixtral 이후 Mistral의 첫 MoE다.
2. 기본(base)판과 지시 학습(instruct)판을 모두 Apache 2.0으로 냈다. 같은 발표의 Ministral 3(14B, 8B, 3B, 밀집 모델)도 모두 Apache 2.0이다.
3. NVFP4 체크포인트로 8×A100 또는 8×H100 노드 하나에서 vLLM으로 돌릴 수 있다고 적었다. 영어·중국어 밖 다국어 대화 성능을 강점으로 든다.

## 절별 요약
| 항목 | 내용 | 어디서 |
| --- | --- | --- |
| 입력 | 이미지 이해를 한다 | 발표문 Mistral Large 3 절 |
| 학습 | NVIDIA H200 3000장으로 처음부터 학습 | 발표문 |
| 추론판 | "곧 나온다"고 적음(발표 시점) | 발표문 |
| Bedrock | 도쿄 등 In-Region 제공, 서울 없음. 문맥 256K(모델 카드) | [[Bedrock 리전별 모델 제공(AWS 2026)]] |

## 내 생각
- maat 판정자로는 제작사(프랑스 Mistral AI)가 Claude·OpenAI와 다른 세 번째 계열이라 교차 판정에 쓸 수 있다. 다만 로컬 실행은 GPU 8장 규모라 어렵고, 클라우드(도쿄 Bedrock) 후보다(추정).
- 로컬 후보로는 같은 계열의 Ministral 3 14B를 따로 확인할 만하다. **확인 필요**(크기별 메모리 요구는 읽지 않음)

## 어디에 쓸까
- [[AI 리뷰 층 설계]]
- [[maat 판단 보류와 재시도 정책]]
- [[Bedrock 리전별 모델 제공(AWS 2026)]]
