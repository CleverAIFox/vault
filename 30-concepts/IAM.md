---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["AWS IAM", "Identity and Access Management", "AWS Identity and Access Management"]
en_label: "AWS Identity and Access Management"
definition: "AWS 자원에 대한 접근을 안전하게 제어하도록 돕는 AWS 웹 서비스이다. 사용자가 어떤 자원에 접근할 수 있는지 정하는 권한을 관리하고, 누가 인증되고(로그인) 인가되어(권한을 가져) 자원을 쓰는지 제어한다."
scope_note: "여기서는 AWS의 서비스 이름이다. 일반 개념인 신원·접근 관리와 구별한다."
broader_instantial: ["[[서비스]]"]
related: ["[[인증]]", "[[인가]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# IAM

> 한 줄 요약: AWS에서 누가 어떤 자원을 쓸 수 있는지 정하고 관리하는 서비스.

## 정의
- AWS 자원에 대한 접근을 안전하게 제어하도록 돕는 AWS 웹 서비스이다. 사용자가 어떤 자원에 접근할 수 있는지 정하는 권한을 관리하고, 누가 인증되고(로그인) 인가되어(권한을 가져) 자원을 쓰는지 제어한다. [[IAM 사용 설명서(AWS)]]의 「What is IAM?」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html).

## 헷갈리는 것·비교
- 여기서는 AWS의 서비스 이름이다. 일반 개념인 신원·접근 관리와 구별한다.

## 관계
- 이것을 먼저 알아야 하는 것: [[IAM OIDC ID 공급자]]. 자료: 정의가 "entities in IAM"이라고 쓴다.
- 이것을 먼저 알아야 하는 것: [[IAM 사용자]]. 자료: IAM 사용 설명서가 IAM 사용자를 IAM에서 만드는 개체로 설명한다.
- 이것을 먼저 알아야 하는 것: [[IAM 역할]]. 자료: 정의가 역할을 IAM 자격의 하나로 쓴다.
- 이것을 먼저 알아야 하는 것: [[IAM 정책]]. 자료: 문서가 정책을 만들어 IAM 자격이나 자원에 붙여 접근을 관리한다고 쓴다.
- 관련: [[인가]]. 자료: 같은 문장이 누가 인가되는지 제어한다고 쓴다.
- 관련: [[인증]]. 자료: 소개가 IAM으로 누가 인증되는지 제어한다고 쓴다.
- 상위(사례): [[서비스]]. 정의 견줌: 정의가 「…AWS 웹 서비스이다」로 끝나고, IAM은 서비스 부류의 개별 하나다.

## 키워드 출처
- vault#36 교안 키워드 `iam`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
