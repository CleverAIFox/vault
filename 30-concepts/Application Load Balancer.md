---
type: concept
created: 2026-12-29
area: ["operations"]
subject: ["ccs/networks"]
tags: []
alt_labels: ["ALB", "애플리케이션 로드 밸런서"]
en_label: "Application Load Balancer"
definition: "OSI 모형의 일곱째 계층인 응용 계층에서 동작하는 AWS Elastic Load Balancing의 로드 밸런서로, 요청을 받으면 리스너 규칙을 우선순위대로 평가해 적용할 규칙을 정하고 그 규칙 동작의 대상 그룹에서 대상을 고른다."
no_broader: "정의의 상위어 「로드 밸런서」 노트가 없다."
related: ["[[대상 그룹 상태 확인(ALB)]]"]
derives_from: ["[[Application Load Balancer 사용 설명서(AWS)]]"]
---
# Application Load Balancer

> 한 줄 요약: AWS에서 HTTP 같은 응용 계층 요청을 여러 대상에 나눠 보내는 로드 밸런서다.

## 정의
- OSI 모형의 일곱째 계층인 응용 계층에서 동작하는 AWS Elastic Load Balancing의 로드 밸런서로, 요청을 받으면 리스너 규칙을 우선순위대로 평가해 적용할 규칙을 정하고 그 규칙 동작의 대상 그룹에서 대상을 고른다. [[Application Load Balancer 사용 설명서(AWS)]]의 「What is an Application Load Balancer? > Application Load Balancer components; Application Load Balancer overview」 설명에서 정리함(https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html).

## 관계
- 상위 없음: 정의의 상위어 「로드 밸런서」 노트가 없다.
- 관련: [[대상 그룹 상태 확인(ALB)]]. 자료: 「Health checks are performed on all targets registered to a target group that is specified in a listener rule for your load balancer.」 상태 확인은 대상 그룹 단위로 설정해(「You can configure health checks on a per target group basis」) 로드 밸런서의 부분이라 하지 않는다.
- 하위(부분): [[리스너(ALB)]]. 자료: AWS: 「You add one or more listeners to your load balancer. A listener checks for connection requests from clients, using the protocol and port that you configure.」(https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html)
