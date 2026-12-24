---
type: source
created: 2026-12-25
area: [construction]
subject: [ccs/computing-methodologies]
tags: [company/google]
dc_type: Text
access: public
basis: claim
url: https://blog.google/technology/developers/gemma-3/
creator: ["Google DeepMind"]
part_of: []
claim: Gemma 3는 1B~27B 크기의 오픈 가중치 모델로 GPU 한 장에서 돌도록 만들었고, Apache가 아니라 Gemma Terms of Use를 따른다.
checked: 2026-12-25
archive:
---
# Gemma 3 발표(Google 2025)

> 한 줄 요약: Google이 2025-03-12에 낸 오픈 모델 계열. 1B·4B·12B·27B 네 크기, 140개 넘는 언어, 128k 문맥. 라이선스는 Google의 Gemma Terms of Use다.

## 출처
- Clement Farabet, Tris Warkentin(Google DeepMind), *Introducing Gemma 3: The most capable model you can run on a single GPU or TPU*, Mar 12, 2025(페이지에 표시). blog.google 주소는 /innovation-and-ai/technology/developers-tools/gemma-3/ 로 넘어간다. 2026-12-25에 본문을 직접 읽음(페이지 위의 AI 생성 요약은 쓰지 않음).
- Gemma 3 모델 카드(ai.google.dev/gemma/docs/core/model_card_3 → gemma.ai/models/gemma-3/). 지금은 "Previous generations" 아래에 있다.
- Gemma Terms of Use(ai.google.dev/gemma/terms → gemma.ai/resources/terms/), Last modified: April 1, 2026.
- 기술 보고서: arXiv 2503.19786(모델 카드의 인용. 본문은 읽지 않음).

## 핵심 세 줄
1. 크기는 1B, 4B, 12B, 27B이고, 전화기·노트북·워크스테이션에서 돌도록 만들었다고 적었다. 공식 양자화판도 냈다(발표문).
2. 문맥은 4B·12B·27B가 128K, 1B와 나중에 나온 270M이 32K다. 4B 이상은 이미지도 입력으로 받는다(모델 카드 Inputs and outputs).
3. 라이선스는 Gemma Terms of Use다. 금지 사용 정책(Prohibited Use Policy)을 계약에 끌어들이고, Google이 위반으로 보는 사용을 원격 등으로 제한할 권리를 둔다(약관 3.2). 출력물에는 권리를 주장하지 않는다(3.3).

## 절별 요약
| 항목 | 내용 | 어디서 |
| --- | --- | --- |
| 언어 | 140개 넘는 언어 | 발표문 |
| 기능 | 함수 호출, 구조화 출력 | 발표문 |
| 내려받기 | Hugging Face google/gemma-3-27b-it 등은 약관에 동의해야 받는 저장소(gated: manual) | Hugging Face API |
| Bedrock | 4B IT, 12B IT, 27B PT가 도쿄 등 In-Region, 서울 없음 | [[Bedrock 리전별 모델 제공(AWS 2026)]] |

## Gemma 4와의 관계
- 지금 Gemma 문서의 기본 모델은 Gemma 4이고, Gemma 3는 이전 세대로 옮겨졌다.
- Gemma Terms of Use는 부록의 모델(Gemma 3 포함)에만 적용되고, Gemma 4는 따로 "Gemma 4 license"를 따른다고 약관 첫머리에 적혀 있다. Hugging Face google/gemma-4-31b의 라이선스 표시는 apache-2.0이고 동의 절차가 없다.
- vault의 [[AI 리뷰 층 설계]]는 로컬 후보로 "Gemma 3 계열"을 적었다. Gemma 4가 라이선스 제약이 더 적으니 후보를 다시 볼 만하다(추정). Gemma 4 발표 자료 노트는 아직 없다.

## 내 생각
- maat 판정자로 쓰기 좋은 점: 제작사(Google)가 다른 계열이고, 27B 이하라 로컬에서 돌릴 수 있고, 다국어를 내세운다.
- 걸리는 점: Gemma 3는 자체 약관이라 금지 사용 정책을 지켜야 하고 정책이 바뀔 수 있다. 법 판단 보조는 금지 목록에 드는지 원문으로 확인해야 한다. **확인 필요**(금지 사용 정책 본문은 읽지 않음)

## 어디에 쓸까
- [[AI 리뷰 층 설계]]
- [[maat 판단 보류와 재시도 정책]]
- [[Bedrock 리전별 모델 제공(AWS 2026)]]
