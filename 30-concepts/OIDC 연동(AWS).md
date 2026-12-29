---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["OIDC federation", "웹 ID 연동"]
en_label: "OIDC federation"
definition: "GitHub Actions 같은 응용이 OIDC 호환 IdP로 AWS에 인증하는 방식이다. 응용은 인증 토큰(JWT)을 받아, AWS 계정의 특정 자원을 쓸 권한을 가진 IAM 역할에 대응하는 AWS 임시 보안 자격 증명으로 바꾼다."
scope_note: "현재 IAM 사용 설명서는 이 방식을 \"OIDC federation\"이라 부른다. \"웹 ID 연동(web identity federation)\"을 이 개념의 옛 이름으로 둔 것은 설명서 본문에서 확인하지 못했다(확인 필요)."
broader_generic: ["[[방법]]"]
prerequisites: ["[[IAM OIDC ID 공급자]]"]
related: ["[[IAM 역할]]", "[[인증]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# OIDC 연동(AWS)

> 한 줄 요약: 외부 로그인 토큰을 받아 AWS 임시 자격 증명으로 바꿔 쓰는 연동 방식.

## 정의
- GitHub Actions 같은 응용이 OIDC 호환 IdP로 AWS에 인증하는 방식이다. 응용은 인증 토큰(JWT)을 받아, AWS 계정의 특정 자원을 쓸 권한을 가진 IAM 역할에 대응하는 AWS 임시 보안 자격 증명으로 바꾼다. [[IAM 사용 설명서(AWS)]]의 「OIDC federation」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html).

## 헷갈리는 것·비교
- 현재 IAM 사용 설명서는 이 방식을 "OIDC federation"이라 부른다. "웹 ID 연동(web identity federation)"을 이 개념의 옛 이름으로 둔 것은 설명서 본문에서 확인하지 못했다(확인 필요).
- SAML 2.0 연동, IAM Identity Center 연동과 구별한다.

## 관계
- 먼저 알 것: [[IAM OIDC ID 공급자]]. 정의 견줌: 연동은 AWS 계정과 OIDC IdP 사이의 신뢰를 세우는 IAM OIDC ID 공급자를 전제로 한다.
- 관련: [[IAM 역할]]. 자료: 정의가 임시 자격 증명이 IAM 역할에 대응한다고 쓴다.
- 관련: [[인증]]. 자료: 정의가 OIDC로 AWS에 인증한다고 쓴다.
- 상위(종류): [[방법]]. 정의 견줌: 정의가 「…AWS에 인증하는 방식이다」로 끝나 상위어가 방식(방법)이다.

## 키워드 출처
- vault#36 교안 키워드 `web-identity-federation`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
- vault#36 교안 키워드 `oidc-federation`. 이 노트와 같은 개념이라 별명으로 더했다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
