---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Amazon Resource Name"]
en_label: "Amazon Resource Name"
definition: "AWS 자원을 고유하게 식별하는 이름이다. IAM 정책, Amazon RDS 태그, API 호출처럼 AWS 전체에서 자원을 모호하지 않게 지정해야 할 때 쓴다."
scope_note: "ARN은 비밀이나 민감 정보로 보지 않는다."
no_broader: "정의의 상위어 「이름」이 식별자의 이름이나 별명이 아니고, AWS 문서가 ARN을 식별자라 적은 문장을 이 노트에 두지 않았다."
related: ["[[IAM 정책]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# ARN

> 한 줄 요약: AWS 전체에서 자원 하나를 콕 집어 가리키는 이름.

## 정의
- AWS 자원을 고유하게 식별하는 이름이다. IAM 정책, Amazon RDS 태그, API 호출처럼 AWS 전체에서 자원을 모호하지 않게 지정해야 할 때 쓴다. [[IAM 사용 설명서(AWS)]]의 「Identify AWS resources with Amazon Resource Names (ARNs)」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html).

## 헷갈리는 것·비교
- ARN은 비밀이나 민감 정보로 보지 않는다.

## 관계
- 관련: [[IAM 정책]]. 자료: 문서가 IAM 정책에서 자원을 지정할 때 ARN이 필요하다고 쓴다.
- 상위 없음: 정의의 상위어 「이름」이 식별자의 이름이나 별명이 아니고, AWS 문서가 ARN을 식별자라 적은 문장을 이 노트에 두지 않았다.

## 키워드 출처
- vault#36 교안 키워드 `arn`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
