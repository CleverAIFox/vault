---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["IAM role", "역할(AWS IAM)"]
en_label: "IAM role"
definition: "특정 권한을 가지며, 한 사람에 묶이지 않고 필요한 누구나 맡을(assume) 수 있게 만든 IAM 자격(identity)이다. 비밀번호나 액세스 키 같은 장기 자격 증명이 없고, 역할을 맡으면 그 역할 세션의 임시 보안 자격 증명을 준다."
no_broader: "IAM 서비스가 이 자원을 저장한다는 문장은 부분 관계를 말하지 않는다."
prerequisites: ["[[IAM]]"]
related: ["[[IAM 사용자]]", "[[IAM 정책]]", "[[IAM OIDC ID 공급자]]", "[[OIDC 연동(AWS)]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# IAM 역할

> 한 줄 요약: 필요한 사람이나 서비스가 잠시 맡아 임시 자격 증명으로 쓰는 AWS 권한 묶음.

## 정의
- 특정 권한을 가지며, 한 사람에 묶이지 않고 필요한 누구나 맡을(assume) 수 있게 만든 IAM 자격(identity)이다. 비밀번호나 액세스 키 같은 장기 자격 증명이 없고, 역할을 맡으면 그 역할 세션의 임시 보안 자격 증명을 준다. [[IAM 사용 설명서(AWS)]]의 「IAM roles」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html).

## 관계
- 먼저 알 것: [[IAM]]. 자료: 정의가 역할을 IAM 자격의 하나로 쓴다.
- 하위(부분): [[역할 신뢰 정책]]. 자료: 정의가 신뢰 정책은 IAM의 역할에 붙는 필수 정책이라고 쓴다.
- 관련: [[IAM OIDC ID 공급자]]. 자료: 문서가 OIDC ID 공급자를 만든 뒤 IAM 역할을 하나 이상 만들어야 한다고 쓴다.
- 관련: [[IAM 사용자]]. 자료: 정의가 역할은 권한 정책을 가진 AWS 자격이라는 점에서 IAM 사용자와 비슷하나 한 사람에 묶이지 않는다고 쓴다.
- 관련: [[IAM 정책]]. 자료: 정의가 역할의 권한을 권한 정책이 정한다고 쓴다.
- 관련: [[OIDC 연동(AWS)]]. 자료: 정의가 임시 자격 증명이 IAM 역할에 대응한다고 쓴다.
- 상위 없음: IAM 서비스가 이 자원을 저장한다는 문장은 부분 관계를 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `iam-role`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
