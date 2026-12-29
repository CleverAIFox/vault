---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/networks"]
tags: []
alt_labels: ["대상 상태 검사", "target health check"]
en_label: "health check (Application Load Balancer target group)"
definition: "Application Load Balancer가 등록된 대상의 상태를 시험하려고 그 대상에 주기적으로 요청을 보내는 시험이다."
no_broader: "정의의 상위어 「시험」에 해당하는 개념 노트가 없다. [[Application Load Balancer]]가 하는 시험이지만 AWS는 상태 확인을 대상 그룹마다 설정하므로 그 부분으로 두지 않는다. 상태 검사 노트는 GitHub의 커밋 검사라 뜻이 다르다."
related: ["[[리스너(ALB)]]", "[[Application Load Balancer]]"]
derives_from: ["[[Application Load Balancer 사용 설명서(AWS)]]"]
---
# 대상 그룹 상태 확인(ALB)

> 한 줄 요약: 부하 분산기가 대상이 건강한지 주기적으로 시험하는 것이다.

## 정의
- Application Load Balancer가 등록된 대상의 상태를 시험하려고 그 대상에 주기적으로 요청을 보내는 시험이다. [[Application Load Balancer 사용 설명서(AWS)]]의 「Health checks for Application Load Balancer target groups」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html).

## 헷갈리는 것·비교
- 「상태 검사」(GitHub status checks)는 커밋마다 도는 외부 과정으로 다른 개념이다.

## 관계
- 관련: [[리스너(ALB)]]. 자료: 리스너 문서는 리스너 규칙이 등록한 대상으로 요청을 보내는 방식을 정한다고 적고, 상태 확인 문서는 부하 분산기 노드가 건강한 대상에만 요청을 보낸다고 적는다.
- 상위 없음: 정의의 상위어 「시험」에 해당하는 개념 노트가 없다. [[Application Load Balancer]]가 하는 시험이지만 AWS는 상태 확인을 대상 그룹마다 설정하므로 그 부분으로 두지 않는다. 상태 검사 노트는 GitHub의 커밋 검사라 뜻이 다르다.
- 관련: [[Application Load Balancer]]. 자료: 「Health checks are performed on all targets registered to a target group that is specified in a listener rule for your load balancer.」 상태 확인은 대상 그룹 단위로 설정해(「You can configure health checks on a per target group basis」) 로드 밸런서의 부분이라 하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `target-group-health-check`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
