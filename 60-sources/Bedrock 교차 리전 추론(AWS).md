---
type: source
created: 2026-12-26
area: [operations, security]
subject: [ccs/computer-systems-organization, ccs/security-and-privacy]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
creator: ["Amazon Web Services"]
claim: Amazon Bedrock의 In-Region 호출은 요청이 지정한 리전을 떠나지 않고, Geographic 교차 리전 추론은 프로필의 지리 경계 안 리전으로, Global 교차 리전 추론은 전 세계 지원 상용 리전 어디로든 보낸다. 교차 리전 추론에서는 입력과 출력이 원래 리전 밖으로 옮겨질 수 있고, 남용 탐지를 위해 저장하는 경우 도착 리전에 저장된다.
checked: 2026-12-26
---
# Bedrock 교차 리전 추론(AWS)

> 한 줄 요약: Bedrock 호출 방식은 셋이다. In-Region은 그 리전 안, Geographic은 그 지리권 안, Global은 전 세계 상용 리전 어디서든 처리된다. 어디로 갈 수 있는지는 접두사가 아니라 프로필의 도착 리전 목록으로 확인한다.

## 출처
- 저자·기관: Amazon Web Services, *Amazon Bedrock User Guide*. 페이지에 날짜 표시가 없다.
- 읽은 곳(2026-12-26, 각 페이지의 공식 마크다운판 `.md`, 전문):
  - *Route model inference requests across AWS Regions with cross-Region inference*(위 url)
  - *Geographic cross-Region inference*(geographic-cross-region-inference)
  - *Global cross-Region inference*(global-cross-region-inference)
  - *Supported Regions and models for inference profiles*(inference-profiles-support)
  - *Regional availability by models*(models-region-compatibility): 첫 절과 비교표만. 모델별 표는 [[Bedrock 리전별 모델 제공(AWS)]]에서 읽었다.
  - *Amazon Bedrock abuse detection*(abuse-detection)

## 핵심
1. In-Region: "Your requests never leave the AWS Region you specify. Use this when regulations require strict single-Region data processing." 비교표의 데이터 상주는 "Strictly within one Region"이다(*Regional availability by models* 첫 절).
2. Geographic: 프로필에 묶인 지리권(US, Canada, EU, Asia Pacific, Japan, Australia, India) 안의 리전으로 보낸다. "Cross-Region inference requests to an inference profile tied to a geography ... stay within that geography." 그러나 "Your input prompts and output results might move outside of your source Region during cross-Region inference. To the extent we store data for abuse detection, your input prompts and output results will be stored in the destination region."(*Geographic cross-Region inference*)
3. Global: "Bedrock routes your request to a supported commercial Region worldwide." 도착 리전은 "include all commercial Regions"이고, AWS가 상용 리전을 늘리면 목록이 바뀔 수 있다. 지리권 프로필의 도착 리전 목록은 "will never change"(*Supported Regions and models for inference profiles*, 주의 상자).
4. 확인 방법: 데이터 상주 요건이 있으면 쓸 모든 출발 리전에서 GetInferenceProfile을 불러 도착 리전을 모두 확인하라. "Don't rely on the geographic prefix in an inference profile ID alone to determine where requests can be routed."(같은 페이지, Important)
5. 기록과 통제: CloudTrail은 교차 리전 요청을 출발 리전에 기록하고, `additionalEventData.inferenceRegion`에 처리 리전이 남는다. 교차 리전 데이터는 AWS 망 안에서 암호화되어 오가며 공용 인터넷을 지나지 않는다. 교차 리전 추론은 계정에서 켜지 않은 리전(옵트인 리전 포함)으로도 갈 수 있다. Global은 SCP에서 `"aws:RequestedRegion": "unspecified"`를 막아 끌 수 있다(*Global cross-Region inference*).

## 절별 요약
### 이슈의 확인 질문(maat 판정자, 2026-12-23 기록)
- 도쿄(ap-northeast-1) In-Region 직접 호출이 요청을 다른 리전으로 보내지 않는가: 문서는 In-Region 일반에 대해 "never leave the AWS Region you specify"라고 쓴다. 도쿄만 따로 말하지는 않는다. In-Region 호출은 접두사 없는 모델 ID(예: `anthropic.claude-...`)로 한다고 비교표가 보인다.
- Global 경로가 요청을 어느 리전으로 보낼 수 있는가: 지원되는 전 세계 상용 리전 전부다. 목록은 늘 수 있다. 실제 목록은 출발 리전에서 GetInferenceProfile의 `models` 필드로 본다.
- 데이터가 출발 리전 밖에서 처리·저장되는가: Geographic은 지리권 안이지만 출발 리전 밖에서 처리될 수 있고, 남용 탐지용으로 저장하면 도착 리전에 저장된다. 옵트인 리전으로 보낸 경우 "Your input prompts and output results may be stored in the opt-in Regions for abuse detection purposes." Global 페이지는 저장 위치를 따로 적지 않고, 데이터 상주 요건이 있으면 Global이 맞는지 따져 보라고만 쓴다.
- 남용 탐지 저장 대상(*abuse detection*): gpt-oss 계열을 뺀 OpenAI 모델은 분류기가 표시한 트래픽을 최대 30일, 일부 Anthropic 모델(Claude Fable 5, 5.1, 5.2, Opus 5.6)과 CVP 모델은 ZDR 승인 계정이 아니면 모든 트래픽을 최대 30일 보관한다. gpt-oss-120b·20b는 이 보관 대상에서 빠진다고 적혀 있다.

### 비용과 한도
- 교차 리전 라우팅에 추가 비용은 없고 값은 출발 리전 기준이다. Global은 Geographic보다 입력·출력 토큰 값이 약 10% 싸다.
- 지리권 프로필은 "Cross-region model inference requests/tokens per minute for ${Model}", Global은 "Global Cross-region model inference ..." 할당량을 쓴다(AWS General Reference의 Bedrock service quotas).

## 내 생각
- *Supported Regions and models for inference profiles*의 주의 상자에 "Global 프로필은 지금 Claude Sonnet 4에만, 출발 리전 다섯 곳(오리건, 버지니아 북부, 오하이오, 아일랜드, 도쿄)에서만 된다"는 문장이 남아 있다. 같은 사용자 안내서의 모델별 표에는 Global이 되는 모델이 여럿이라 이 문장은 낡은 것으로 보인다(추정). 모델별 표와 GetInferenceProfile 응답을 따른다.
- 판정자 입력이 일본 밖으로 나가면 안 된다면 In-Region(접두사 없는 모델 ID)을 쓰고, SCP로 Global(`unspecified`)을 막는다. 지리권 프로필도 출발 리전 밖으로 나갈 수 있으니 같은 기준으로는 쓰지 않는다(추정).

## 어디에 쓸까
- [[Bedrock 리전별 모델 제공(AWS)]]
- 이미 기대는 곳: maat ADR-0004(판정자 모델)의 경로 선택. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
