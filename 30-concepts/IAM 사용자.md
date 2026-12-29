---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["IAM user"]
en_label: "IAM user"
definition: "AWS 계정 안에 만드는 개체로, 그것을 써서 AWS 자원과 상호작용하는 사람이나 워크로드를 나타낸다. 이름과 자격 증명으로 이뤄진다."
no_broader: "IAM 서비스가 이 자원을 저장한다는 문장은 부분 관계를 말하지 않고, 정의는 전체를 AWS 계정으로 둔다."
prerequisites: ["[[IAM]]"]
related: ["[[AWS 보안 자격 증명]]", "[[IAM 역할]]", "[[액세스 키(AWS)]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# IAM 사용자

> 한 줄 요약: AWS 계정 안에서 사람이나 프로그램을 나타내는, 이름과 자격 증명을 가진 계정 단위.

## 정의
- AWS 계정 안에 만드는 개체로, 그것을 써서 AWS 자원과 상호작용하는 사람이나 워크로드를 나타낸다. 이름과 자격 증명으로 이뤄진다. [[IAM 사용 설명서(AWS)]]의 「IAM users」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html).

## 헷갈리는 것·비교
- 관리자 권한을 가진 IAM 사용자도 AWS 계정 루트 사용자와는 다르다. AWS는 사람 사용자에게 IAM 사용자 대신 임시 자격 증명을 쓰는 연동을 권한다.

## 관계
- 먼저 알 것: [[IAM]]. 자료: IAM 사용 설명서가 IAM 사용자를 IAM에서 만드는 개체로 설명한다.
- 관련: [[AWS 보안 자격 증명]]. 자료: 정의가 IAM 사용자는 이름과 자격 증명으로 이뤄진다고 쓴다.
- 관련: [[IAM 역할]]. 자료: 정의가 역할은 권한 정책을 가진 AWS 자격이라는 점에서 IAM 사용자와 비슷하나 한 사람에 묶이지 않는다고 쓴다.
- 관련: [[액세스 키(AWS)]]. 자료: 같은 문장이 IAM 사용자의 자격 증명이라고 쓴다.
- 상위 없음: IAM 서비스가 이 자원을 저장한다는 문장은 부분 관계를 말하지 않고, 정의는 전체를 AWS 계정으로 둔다.

## 키워드 출처
- vault#36 교안 키워드 `iam-user`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
