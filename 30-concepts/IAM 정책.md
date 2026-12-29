---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["IAM policy", "정책(AWS)"]
en_label: "policy (AWS IAM)"
definition: "자격이나 자원에 연결되어 그 권한을 정하는 AWS 객체다. IAM 주체(사용자나 역할)가 요청하면 AWS가 정책을 평가해 허용할지 거부할지 정하며, 대부분 JSON 문서로 저장된다."
scope_note: "AWS는 자격 기반 정책, 자원 기반 정책, 권한 경계, SCP, RCP, ACL, 세션 정책 등 열 가지 정책 유형을 지원한다."
no_broader: "정의의 상위어 「AWS 객체」는 Python 객체 노트와 뜻이 다르고, 자원 기반 정책은 IAM이 아니라 그 자원에 붙어 저장되므로 IAM의 부분이라고도 할 수 없다. 「대부분 JSON 문서」라 모든 사례가 문서라고도 할 수 없다."
prerequisites: ["[[IAM]]"]
related: ["[[IAM 역할]]", "[[인가]]", "[[ARN]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# IAM 정책

> 한 줄 요약: AWS에서 누가 무엇을 해도 되는지 적어 사용자·역할·자원에 붙이는 JSON 문서.

## 정의
- 자격이나 자원에 연결되어 그 권한을 정하는 AWS 객체다. IAM 주체(사용자나 역할)가 요청하면 AWS가 정책을 평가해 허용할지 거부할지 정하며, 대부분 JSON 문서로 저장된다. [[IAM 사용 설명서(AWS)]]의 「Policies and permissions in AWS Identity and Access Management」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html).

## 헷갈리는 것·비교
- AWS는 자격 기반 정책, 자원 기반 정책, 권한 경계, SCP, RCP, ACL, 세션 정책 등 열 가지 정책 유형을 지원한다.

## 관계
- 먼저 알 것: [[IAM]]. 자료: 문서가 정책을 만들어 IAM 자격이나 자원에 붙여 접근을 관리한다고 쓴다.
- 하위(종류): [[역할 신뢰 정책]]. 자료: 정의가 역할 신뢰 정책을 "a required resource-based policy"라 하고, 정책 문서가 자원 기반 정책을 정책 유형의 하나로 든다.
- 관련: [[ARN]]. 자료: 문서가 IAM 정책에서 자원을 지정할 때 ARN이 필요하다고 쓴다.
- 관련: [[IAM 역할]]. 자료: 정의가 역할의 권한을 권한 정책이 정한다고 쓴다.
- 관련: [[인가]]. 정의 견줌: 정책의 권한이 요청의 허용·거부를 정하므로 인가의 수단이다.
- 상위 없음: 정의의 상위어 「AWS 객체」는 Python 객체 노트와 뜻이 다르고, 자원 기반 정책은 IAM이 아니라 그 자원에 붙어 저장되므로 IAM의 부분이라고도 할 수 없다. 「대부분 JSON 문서」라 모든 사례가 문서라고도 할 수 없다.

## 키워드 출처
- vault#36 교안 키워드 `iam-policy`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
