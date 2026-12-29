---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["OIDC ID 공급자", "IAM OIDC identity provider", "OIDC 공급자(AWS)"]
en_label: "IAM OIDC identity provider"
definition: "Google이나 Salesforce처럼 OpenID Connect(OIDC) 표준을 지원하는 외부 ID 공급자(IdP) 서비스를 기술하는 IAM 안의 개체이다. OIDC 호환 IdP와 AWS 계정 사이에 신뢰를 세울 때 쓴다."
no_broader: "IAM 서비스가 이 자원을 저장한다는 문장은 부분 관계를 말하지 않는다."
prerequisites: ["[[IAM]]"]
related: ["[[IAM 역할]]", "[[역할 신뢰 정책]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# IAM OIDC ID 공급자

> 한 줄 요약: 외부 OIDC 로그인 서비스를 AWS 계정이 믿도록 IAM에 등록해 둔 항목.

## 정의
- Google이나 Salesforce처럼 OpenID Connect(OIDC) 표준을 지원하는 외부 ID 공급자(IdP) 서비스를 기술하는 IAM 안의 개체이다. OIDC 호환 IdP와 AWS 계정 사이에 신뢰를 세울 때 쓴다. [[IAM 사용 설명서(AWS)]]의 「Create an OpenID Connect (OIDC) identity provider in IAM」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html).

## 관계
- 먼저 알 것: [[IAM]]. 자료: 정의가 "entities in IAM"이라고 쓴다.
- 이것을 먼저 알아야 하는 것: [[OIDC 연동(AWS)]]. 정의 견줌: 연동은 AWS 계정과 OIDC IdP 사이의 신뢰를 세우는 IAM OIDC ID 공급자를 전제로 한다.
- 관련: [[IAM 역할]]. 자료: 문서가 OIDC ID 공급자를 만든 뒤 IAM 역할을 하나 이상 만들어야 한다고 쓴다.
- 관련: [[역할 신뢰 정책]]. 자료: IAM Principal 요소 문서가 직접 추가한 OIDC 공급자의 ARN을 역할 신뢰 정책에 적는다고 쓴다.
- 상위 없음: IAM 서비스가 이 자원을 저장한다는 문장은 부분 관계를 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `oidc-identity-provider`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
