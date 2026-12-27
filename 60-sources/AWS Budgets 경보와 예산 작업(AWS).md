---
type: source
created: 2026-12-26
area: [operations, economics]
subject: [ccs/computer-systems-organization]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-controls.html
creator: ["Amazon Web Services"]
claim: AWS Budgets 경보는 이메일·SNS로 알릴 뿐이고, 지출을 막으려면 IAM 정책·SCP 적용이나 EC2·RDS 인스턴스 대상 지정 같은 예산 작업을 따로 붙여야 한다. Bedrock은 조직 관리 계정의 계정 단위 AI 비용 예산이 한도에 닿으면 SCP로 새 요청을 막을 수 있다.
checked: 2026-12-26
---
# AWS Budgets 경보와 예산 작업(AWS)

> 한 줄 요약: 예산 경보는 알리기만 한다. 막으려면 예산 작업(IAM 정책, SCP, EC2·RDS 대상)을 붙이고, Bedrock은 AI 비용 예산의 차단 기능을 쓴다. 차단은 새 요청만 막고 이미 돌던 일은 못 막는다.

## 출처
- 저자·기관: Amazon Web Services, *AWS Cost Management User Guide*와 *Amazon Bedrock User Guide*. 페이지에 날짜 표시가 없다.
- 읽은 곳(2026-12-26, 각 페이지의 공식 마크다운판 `.md`):
  - *Configuring budget actions*(위 url), *Configuring a budget action*(budgets-action-configure), *Blocking Amazon Bedrock usage with an AI cost budget*(budgets-action-block-bedrock): 전문.
  - *Managing your costs with AWS Budgets*(budgets-managing-costs), *Best practices for AWS Budgets*(budgets-best-practices): 전문.
  - *Creating an AI cost budget for Amazon Bedrock, Kiro, and AWS Quick*(create-ai-cost-budget): 차단·경보·지연 관련 줄만.
  - Bedrock 할당량: *Quotas for Amazon Bedrock*(bedrock/.../quotas), *Quotas for the bedrock-runtime endpoint*(quotas-runtime) 앞부분, *Set spend and rate limits*(gateway-spend) 앞부분, AWS General Reference의 *Amazon Bedrock endpoints and quotas*(https://docs.aws.amazon.com/general/latest/gr/bedrock.html)에서 할당량 이름 몇 개.

## 핵심
1. 경보: 실제(발생 뒤) 또는 예측(발생 전) 지출이 문턱을 넘으면 이메일(최대 10곳)과 SNS 주제 하나로 알린다. 경보마다 이메일, SNS, 예산 작업 중 하나는 있어야 한다(*Configuring a budget action*, *Best practices*).
2. 예산 작업: 문턱을 넘으면 자동으로 또는 사람이 승인한 뒤 작업을 돌린다. 고를 수 있는 것은 IAM 정책 적용, SCP 적용, 특정 EC2·RDS 인스턴스 대상 지정이고, SCP는 관리 계정만 적용할 수 있다. 관리 계정에서 다른 계정에 SCP는 걸 수 있지만 다른 계정의 EC2·RDS는 대상으로 삼을 수 없다(*Configuring budget actions*).
3. 갱신 지연: Budgets 정보는 하루 최대 세 번, 보통 이전 갱신 8~12시간 뒤 갱신된다. AI 비용 예산만 사용 뒤 몇 분 안에 갱신된다(*Managing your costs*). 결제 데이터는 하루 한 번 이상 갱신되고 경보도 그 주기를 따른다(*Best practices*). 곧 일반 예산 경보는 지출이 일어난 뒤 몇 시간 늦게 온다.
4. Bedrock 차단: AI 비용 예산의 지출이 한도의 100%에 닿으면 AWS Budgets가 SCP를 고쳐 `bedrock:InvokeModel*`(Converse 포함), `bedrock:CreateModelInvocationJob`, `bedrock-mantle:CreateInference`를 막는다. 새 예산 기간이 시작되거나 예산을 현재 지출보다 올리면 풀린다(*Blocking Amazon Bedrock usage*).
5. 차단의 한계: "Blocking stops new requests. It doesn't stop Amazon Bedrock work that is already running, such as Provisioned Throughput or batch inference jobs that already started." SCP는 관리 계정에 적용되지 않으므로 관리 계정의 Bedrock 사용은 막히지 않는다(같은 페이지).

## 절별 요약
### Bedrock 차단의 조건(*Blocking Amazon Bedrock usage*)
- 계정 단위 예산이어야 한다. 사용자·그룹 단위 AI 비용 예산(미리 보기)은 알리기만 하고 막지 않는다.
- AWS Organizations 관리 계정에서 만들어야 하고, 모든 기능과 SCP가 켜져 있어야 한다. 멤버 계정이나 단독 계정의 예산으로는 막을 수 없다.
- 예산이 Amazon Bedrock만, "All models"로 덮어야 한다. 쓸 수 있는 필터는 연결 계정(최대 100개)뿐이다.
- 지출이 예산에 반영되기까지 약 5분 걸리고(*Creating an AI cost budget*), 동시에 들어온 요청이 각각 초과분을 더할 수 있다는 말은 Bedrock gateway 쪽 문서에 있다(*Set spend and rate limits*).
- 사용자·그룹 단위로 한도에서 멈추려면 Bedrock gateway의 지출 한도(gated preview)를 쓰라고 한다(*Creating an AI cost budget*).

### EC2 Auto Scaling 주의(*Best practices*)
- 예산 작업으로 Auto Scaling 그룹의 EC2를 멈추면 Auto Scaling이 다시 켜거나 새 인스턴스를 띄운다. 시작 구성이 쓰는 역할의 권한을 빼는 두 번째 작업을 함께 걸어야 효과가 있다.

### Bedrock 호출·토큰 한도(서비스 할당량)
- Bedrock 추론은 토큰 기반 할당량으로 통제한다. 임베딩 모델은 예외로 분당 요청 수(RPM)로 통제한다(*Quotas for Amazon Bedrock*).
- `bedrock-runtime` 엔드포인트의 모델별 할당량: 교차 리전 분당 토큰(입력+출력 합), On-demand 분당 토큰(단일 리전), 계정·리전 단위 Cross-Model Max Tokens Per Day, 모델별 분당 요청 수. RPM은 모델에 따라 있거나 없다. `bedrock-mantle` 엔드포인트는 따로 센다(*Quotas for the bedrock-runtime endpoint*).
- 출력 토큰은 모델별 burndown rate로 할당량 사용량으로 바뀐다. Global 프로필의 계산식은 "Input token count + Cache write input tokens + (Output token count x Burndown rate)"다(*Global cross-Region inference*).
- 계정에 실제로 걸린 할당량은 지역, 계정 나이, 사용·결제 이력 등에 따라 기본값보다 낮을 수 있으니 Service Quotas 콘솔에서 확인하라고 한다. 증액은 자동으로 되지 않는다(*Quotas for Amazon Bedrock*).
- General Reference 예: Cross-Model Max Tokens Per Day 기본값 "Each supported Region: 700,000,000", 조정 불가(No).

## 내 생각
- 이슈의 질문 "예산 경보는 알리기만 하는가": 문서는 경보 자체가 무엇을 막는다고 쓰지 않고, 막는 일은 예산 작업과 Bedrock 차단으로 따로 설명한다. 사용자·그룹 예산을 두고 "send alerts and don't block usage"라고 직접 쓴 곳이 있다. 그래서 알리기만 한다고 보는 것이 문서와 맞다.
- 판정자 호출의 폭주를 막는 1차 장치는 할당량(분당 토큰)과 앱 쪽 상한이고, 예산 차단은 몇 분 늦게 걸리는 마지막 그물이다(추정).

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0004(판정자 모델)의 예산 경보. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
