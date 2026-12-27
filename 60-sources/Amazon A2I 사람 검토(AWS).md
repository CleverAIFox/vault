---
type: source
created: 2026-12-26
area: [quality, operations]
subject: [ccs/computing-methodologies, ccs/human-centered-computing]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-use-augmented-ai-a2i-human-review-loops.html
creator: ["Amazon Web Services"]
claim: AWS 설명서에 따르면 Amazon A2I는 확신이 낮은 ML 예측이나 무작위 표본을 사람 검토로 보내는 흐름을 만드는 서비스이고, 2026-12-26 현재 새 고객을 받지 않으며 새 기능을 내놓을 계획이 없다.
checked: 2026-12-26
---
# Amazon A2I 사람 검토(AWS)

> 한 줄 요약: 모델이 확신하지 못한 예측을 사람에게 넘겨 검토받는 AWS 서비스(Amazon Augmented AI)의 소개 설명서다. 서비스는 새 고객을 받지 않는다.

## 출처
- 기관: Amazon Web Services
- 원제: Using Amazon Augmented AI for Human Review (Amazon SageMaker AI Developer Guide)
- 읽은 곳: 위 URL의 설명서 쪽 본문 전체(2026-12-26). 하위 쪽(시작하기, 사용 사례 노트북, 작업자 관리)은 읽지 않았다.
- 성격: 제품 공급자의 설명서다. 효과에 관한 말은 공급자 주장이고, 이 쪽에 측정 자료는 없다.

## 핵심
1. 상태: "Amazon SageMaker A2I is no longer open to new customers." 기존 고객은 계속 쓸 수 있다. AWS는 보안과 가용성 개선에는 계속 투자하지만 새 기능은 계획하지 않는다고 적는다(쪽 맨 위 Note).
2. 하는 일: Rekognition, Textract, 또는 사용자 모델을 쓸 때 확신이 낮은 예측이나 무작위 예측 표본을 사람이 검토하게 한다(첫 문단).
3. 두 가지 쓰임: 모델이 높은 확신으로 예측하지 못할 때 사람이 끼어들게 하거나, 예측을 계속 감사(audit)하게 한다(What is Amazon Augmented AI?).

## 절별 요약
- 이유로 드는 예: 스캔이 흐리거나 손글씨가 나쁜 주택담보대출 신청서에서 정보를 뽑을 때 사람 검토가 필요할 수 있다. 사람 검토 시스템을 직접 만들면 흐름, 작업·결과 관리 소프트웨어, 많은 검토자 관리가 들어 시간과 돈이 든다고 적는다.
- 내장 흐름: 콘텐츠 검열, 문서 텍스트 추출 같은 흔한 경우용 사람 검토 흐름을 주고, SageMaker나 다른 도구로 만든 모델에는 직접 흐름을 만든다.
- 사용 사례 목록: Textract(단일 쪽 문서의 중요한 키-값 쌍 검토 또는 무작위 표본), Rekognition(확신 낮은 유해 이미지 판정 검토 또는 무작위 표본), SageMaker 엔드포인트의 실시간 추론 검토와 그 결과로 점진 학습, Comprehend, Transcribe(검토 결과로 사용자 어휘 만들기), Translate(확신 낮은 번역), 표 데이터.

## 내 생각
- "확신이 낮으면 사람에게" 와 "무작위 표본으로 계속 감사"를 두 갈래로 나눠 둔 점이 쓸 만하다. 확신 낮은 것만 사람에게 보내면 모델이 높은 확신으로 틀린 사례는 사람이 보지 못한다. 무작위 감사가 그 빈틈을 메운다. 원문은 이 이유를 적지 않는다. 내 해석이다.
- 서비스가 새 고객을 받지 않으므로 제품을 고르는 근거로는 쓰지 않는다. 설계 사례로만 쓴다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]: 5절 L3(사람 검토 대기열)와 같은 구조의 공급자 사례. maat는 모델의 확신이 아니라 프로그램이 가른 원인으로 사람에게 넘긴다(2-1절). A2I는 확신 낮음과 무작위 표본으로 넘긴다는 점이 다르다.
- 쓸 곳: CleverAIFox/maat#50(검토 화면 조사, maat 0.5.0). 이 이슈 본문이 A2I를 사례로 든다(2026-12-27 조사).
