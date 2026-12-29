---
type: source
created: 2026-12-28
area: ["operations"]
subject: ["ccs/networks"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/
creator: ["Amazon Web Services"]
claim: "ALB의 리스너와 대상 그룹 상태 확인을 정의한다."
checked: 2026-12-28
---
# Application Load Balancer 사용 설명서(AWS)

> 한 줄 요약: ALB의 리스너와 대상 그룹 상태 확인을 정의한다.

## 출처
- 현행판
- 읽은 곳: target-group-health-checks.html, load-balancer-listeners.html 2026-12-28 (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Health checks for Application Load Balancer target groups(https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html): Application Load Balancer가 등록된 대상의 상태를 시험하려고 그 대상에 주기적으로 요청을 보내는 시험이다.
2. Listeners for your Application Load Balancers(https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html): 설정한 프로토콜과 포트로 연결 요청을 확인하는 프로세스다.
3. What is an Application Load Balancer? > Application Load Balancer components; Application Load Balancer overview(https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html): OSI 모형의 일곱째 계층인 응용 계층에서 동작하는 AWS Elastic Load Balancing의 로드 밸런서로, 요청을 받으면 리스너 규칙을 우선순위대로 평가해 적용할 규칙을 정하고 그 규칙 동작의 대상 그룹에서 대상을 고른다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[대상 그룹 상태 확인(ALB)]], [[리스너(ALB)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[Application Load Balancer]]
