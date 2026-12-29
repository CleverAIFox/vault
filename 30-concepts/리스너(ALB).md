---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/networks"]
tags: []
alt_labels: ["ALB listener"]
en_label: "listener (Application Load Balancer)"
definition: "설정한 프로토콜과 포트로 연결 요청을 확인하는 프로세스다."
no_broader: "정의의 상위어 「프로세스」는 실행 중인 프로그램이라는 뜻이라 뼈대의 프로세스(입력을 출력으로 바꾸는 활동들의 집합)와 달라 잇지 않는다. 전체인 Application Load Balancer 노트도 없다."
related: ["[[대상 그룹 상태 확인(ALB)]]"]
derives_from: ["[[Application Load Balancer 사용 설명서(AWS)]]"]
---
# 리스너(ALB)

> 한 줄 요약: 정한 포트로 들어오는 연결 요청을 받는 프로세스다.

## 정의
- 설정한 프로토콜과 포트로 연결 요청을 확인하는 프로세스다. [[Application Load Balancer 사용 설명서(AWS)]]의 「Listeners for your Application Load Balancers」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html).

## 관계
- 관련: [[대상 그룹 상태 확인(ALB)]]. 자료: 리스너 문서는 리스너 규칙이 등록한 대상으로 요청을 보내는 방식을 정한다고 적고, 상태 확인 문서는 부하 분산기 노드가 건강한 대상에만 요청을 보낸다고 적는다.
- 상위 없음: 정의의 상위어 「프로세스」는 실행 중인 프로그램이라는 뜻이라 뼈대의 프로세스(입력을 출력으로 바꾸는 활동들의 집합)와 달라 잇지 않는다. 전체인 Application Load Balancer 노트도 없다.

## 키워드 출처
- vault#36 교안 키워드 `listener`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
