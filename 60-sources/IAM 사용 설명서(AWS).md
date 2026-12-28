---
type: source
created: 2026-12-28
area: ["operations", "security"]
subject: ["ccs/security-and-privacy", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
creator: ["Amazon Web Services"]
claim: "IAM 사용 설명서는 IAM, IAM 사용자·역할·정책, 신뢰 정책, 액세스 키, ARN, OIDC ID 공급자와 OIDC 연동, 보안 자격 증명을 정의한다."
checked: 2026-12-28
---
# IAM 사용 설명서(AWS)

> 한 줄 요약: IAM 사용 설명서는 IAM, IAM 사용자·역할·정책, 신뢰 정책, 액세스 키, ARN, OIDC ID 공급자와 OIDC 연동, 보안 자격 증명을 정의한다.

## 출처
- AWS IAM User Guide 온라인판(latest, 날짜 표시 없음)
- 읽은 곳: introduction.html, id_users.html, id_roles.html, access_policies.html, id_credentials_access-keys.html, reference-arns.html, id_roles_providers_create_oidc.html, id_roles_providers_oidc.html, security-creds.html (https://docs.aws.amazon.com/IAM/latest/UserGuide/), 2026-12-28

## 핵심
1. What is IAM?(https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html): AWS 자원에 대한 접근을 안전하게 제어하도록 돕는 AWS 웹 서비스이다. 사용자가 어떤 자원에 접근할 수 있는지 정하는 권한을 관리하고, 누가 인증되고(로그인) 인가되어(권한을 가져) 자원을 쓰는지 제어한다.
2. IAM users(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html): AWS 계정 안에 만드는 개체로, 그것을 써서 AWS 자원과 상호작용하는 사람이나 워크로드를 나타낸다. 이름과 자격 증명으로 이뤄진다.
3. IAM roles(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html): 특정 권한을 가지며, 한 사람에 묶이지 않고 필요한 누구나 맡을(assume) 수 있게 만든 IAM 자격(identity)이다. 비밀번호나 액세스 키 같은 장기 자격 증명이 없고, 역할을 맡으면 그 역할 세션의 임시 보안 자격 증명을 준다.
4. Policies and permissions in AWS Identity and Access Management(https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html): 자격이나 자원에 연결되어 그 권한을 정하는 AWS 객체다. IAM 주체(사용자나 역할)가 요청하면 AWS가 정책을 평가해 허용할지 거부할지 정하며, 대부분 JSON 문서로 저장된다.
5. Roles terms and concepts: Trust policy(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html#term_trust-policy): 역할을 맡도록 믿는 주체(사용자, 역할, 계정, 서비스)를 정의하는 JSON 정책 문서로, IAM의 역할에 반드시 붙는 자원 기반 정책이다.
6. Manage access keys for IAM users(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html): IAM 사용자나 AWS 계정 루트 사용자의 장기 자격 증명으로, AWS CLI나 AWS API로 보내는 프로그램 요청에 서명하는 데 쓴다. 액세스 키 ID와 비밀 액세스 키 두 부분으로 이뤄지며, 요청을 인증하려면 둘을 함께 써야 한다.
7. Identify AWS resources with Amazon Resource Names (ARNs)(https://docs.aws.amazon.com/IAM/latest/UserGuide/reference-arns.html): AWS 자원을 고유하게 식별하는 이름이다. IAM 정책, Amazon RDS 태그, API 호출처럼 AWS 전체에서 자원을 모호하지 않게 지정해야 할 때 쓴다.
8. Create an OpenID Connect (OIDC) identity provider in IAM(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html): Google이나 Salesforce처럼 OpenID Connect(OIDC) 표준을 지원하는 외부 ID 공급자(IdP) 서비스를 기술하는 IAM 안의 개체이다. OIDC 호환 IdP와 AWS 계정 사이에 신뢰를 세울 때 쓴다.
9. OIDC federation(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html): GitHub Actions 같은 응용이 OIDC 호환 IdP로 AWS에 인증하는 방식이다. 응용은 인증 토큰(JWT)을 받아, AWS 계정의 특정 자원을 쓸 권한을 가진 IAM 역할에 대응하는 AWS 임시 보안 자격 증명으로 바꾼다.
10. AWS security credentials(https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html): AWS와 상호작용할 때 내가 누구이며 요청한 자원에 접근할 권한이 있는지 확인하려고 제시하는 정보이다. AWS는 이것으로 요청을 인증하고 인가한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[IAM]], [[IAM 사용자]], [[IAM 역할]], [[IAM 정책]], [[역할 신뢰 정책]], [[액세스 키(AWS)]], [[ARN]], [[IAM OIDC ID 공급자]], [[OIDC 연동(AWS)]], [[AWS 보안 자격 증명]]
