---
type: source
created: 2026-12-25
area: [operations, economics]
subject: [ccs/computer-systems-organization]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
url: https://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.html
creator: ["Amazon Web Services"]
part_of: []
claim: 2026-12-25 기준 Amazon Bedrock 서울 리전에서는 비중국계 오픈 가중치 모델을 쓸 수 없고, gpt-oss·Gemma 3·Mistral Large 3은 도쿄 리전에서 쓸 수 있다.
checked: 2026-12-25
archive:
---
# Bedrock 리전별 모델 제공(AWS 2026)

> 한 줄 요약: AWS 공식 문서의 모델별 리전 표를 보면, 서울(ap-northeast-2)에서 쓸 수 있는 오픈 가중치 모델은 중국 회사 모델(Kimi, GLM)뿐이고 그마저 전 세계 교차 리전 추론으로만 된다.

## 출처
- Amazon Web Services, *Regional availability by models*, Amazon Bedrock User Guide. 날짜 표시 없음. 마크다운판(https://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.md)을 2026-12-25에 받아 표를 셌다.
- 옛 주소 *Supported foundation models*(models-supported.html)와 *Model support by AWS Region*(models-regions.html)은 지금 "내용이 옮겨졌다"는 안내만 있고 위 페이지와 모델 카드로 보낸다.
- 모델 카드: gpt-oss-20b, Mistral Large 3, Gemma 3 27B PT, Kimi K3, GLM 5.3(같은 User Guide의 model-card-*.md).
- 가격: *Amazon Bedrock pricing*(https://aws.amazon.com/bedrock/pricing/), 2026-12-25에 받음.

## 핵심 세 줄
1. 리전 표는 모델마다 리전별로 세 방식(In-Region, Geo 교차 리전, Global 교차 리전)의 지원 여부를 보인다. In-Region만 요청이 그 리전 밖으로 나가지 않는다. Global은 전 세계 상용 리전 어디로든 보낸다(페이지 첫 절).
2. 페이지의 모델 표 152개 중 서울 행이 있는 표는 54개다(모델 이름으로는 52개. Claude 3 Haiku가 세 표). 서울 In-Region으로 되는 것은 Titan Text Embeddings V2, Claude Opus 5, Claude Sonnet 5, TwelveLabs Marengo Embed 3.0, Pegasus v1.2, 그리고 EOL 날짜가 붙은 Claude 3 Haiku뿐이다.
3. 서울에서 되는 오픈 가중치 모델은 Moonshot AI Kimi K3와 Z.AI GLM 5.3·5.4(모델 카드가 open weight라고 적음)이고 모두 Global만 된다. gpt-oss, Gemma, Llama, Mistral, NVIDIA Nemotron, Qwen, DeepSeek은 서울 행이 없다.

## 절별 요약
### 판정자 후보의 리전(표의 In-Region / Geo / Global)
| 모델 | 서울 | 도쿄(ap-northeast-1) | 모델 카드의 출시일 |
| --- | --- | --- | --- |
| gpt-oss-20b, gpt-oss-120b | 없음 | In-Region, Geo | Aug 05, 2025 |
| Gemma 3 4B IT, 12B IT, 27B PT | 없음 | In-Region, Geo | Mar 12, 2025(27B PT) |
| Gemma 4 31B | 없음 | 없음(미국 동·서부, 프랑크푸르트 In-Region만) | 확인 안 함 |
| Mistral Large 3 | 없음 | In-Region, Geo | Dec 2, 2025 |
| Kimi K3 | Global | Global | 18th Sept 2026 |
| GLM 5.3 | Global | Global | October 5, 2026 |

- GLM 5.3 모델 카드: 전체 753B, 토큰당 활성 약 40B의 전문가 혼합(MoE) 모델.
- Kimi K3 모델 카드: 라이선스 링크가 Hugging Face의 moonshotai/Kimi-K3 LICENSE이고, Bedrock 접근은 "Certified Inference Partners" 접근으로 본다고 적혀 있다.

### 가격(1M 토큰당, 입력 / 출력)
| 모델 | 리전 | 값 |
| --- | --- | --- |
| Gemma 3 27B | 미국 동·서부 | $0.23 / $0.38 |
| Gemma 3 27B | 상파울루·도쿄 | $0.28 / $0.46 |
| Mistral Large 3 | 미국 동·서부 | $0.50 / $1.50 |
| gpt-oss-20b | 시드니 | $0.0721 / $0.3090 |
| gpt-oss-120b | 시드니 | $0.1545 / $0.6180 |

- 위 값은 각 모델 절의 첫 탭(Standard)으로 보이는 정적 표에서 읽었다. gpt-oss의 다른 리전 값은 페이지가 리전 선택기로 그려서 받은 HTML에 숫자가 없다. 도쿄의 gpt-oss 가격과, 도쿄 Mistral Large 3 값(페이지에 $0.59/$1.76과 $0.61/$1.82 두 값이 보임)이 어느 등급인지는 **확인 필요**.
- 등급: Priority는 Standard보다 75% 비싸고 Flex는 50% 싸다(페이지 각주). Batch는 OpenAI 절에서 Standard의 50% 할인이라고 적혀 있다.

## 이슈의 기록과 다른 점
- 이슈의 기록("2026-12-21 사본 기준 서울에 비중국계 오픈 가중치 모델 없음")은 오늘도 맞다.
- 덧붙일 점: 서울에서 되는 중국계 오픈 가중치 모델(Kimi, GLM)도 Global 교차 리전뿐이라, 요청이 한국 밖에서 처리될 수 있다. 한국 안에서만 처리하려면(In-Region) 서울에서 오픈 가중치 모델은 하나도 없다.
- 옛 문서 주소 두 개는 내용이 옮겨졌다. 앞으로는 위 url을 쓴다.

## 내 생각
- maat 판정자로 오픈 가중치 모델을 클라우드에서 쓰려면 서울이 아니라 도쿄(gpt-oss, Gemma 3, Mistral Large 3 모두 In-Region)가 가장 가깝다. 데이터가 일본 리전으로 나간다는 점을 결정문에 적어야 한다(추정).
- 리전 표는 자주 바뀐다. 결정에 쓸 때마다 확인 날짜를 새로 적는다.

## 어디에 쓸까
- [[AI 리뷰 층 설계]]
- [[maat 판단 보류와 재시도 정책]]
- [[gpt-oss 발표(OpenAI 2025)]]
- [[Gemma 3 발표(Google 2025)]]
- [[Mistral Large 3 발표(Mistral 2025)]]
