---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["AWS 액세스 키", "장기 액세스 키", "access key"]
en_label: "access key (AWS)"
definition: "IAM 사용자나 AWS 계정 루트 사용자의 장기 자격 증명으로, AWS CLI나 AWS API로 보내는 프로그램 요청에 서명하는 데 쓴다. 액세스 키 ID와 비밀 액세스 키 두 부분으로 이뤄지며, 요청을 인증하려면 둘을 함께 써야 한다."
scope_note: "AWS는 액세스 키 같은 장기 자격 증명 대신 IAM 역할 같은 임시 보안 자격 증명을 쓰라고 권한다. 비밀 액세스 키는 만들 때만 다시 볼 수 있다."
broader_generic: ["[[AWS 보안 자격 증명]]"]
related: ["[[IAM 사용자]]", "[[AWS CLI]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# 액세스 키(AWS)

> 한 줄 요약: 프로그램이 AWS에 요청할 때 서명에 쓰는, 만료되지 않는 키 한 쌍.

## 정의
- IAM 사용자나 AWS 계정 루트 사용자의 장기 자격 증명으로, AWS CLI나 AWS API로 보내는 프로그램 요청에 서명하는 데 쓴다. 액세스 키 ID와 비밀 액세스 키 두 부분으로 이뤄지며, 요청을 인증하려면 둘을 함께 써야 한다. [[IAM 사용 설명서(AWS)]]의 「Manage access keys for IAM users」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html).

## 헷갈리는 것·비교
- AWS는 액세스 키 같은 장기 자격 증명 대신 IAM 역할 같은 임시 보안 자격 증명을 쓰라고 권한다. 비밀 액세스 키는 만들 때만 다시 볼 수 있다.

## 관계
- 상위(종류): [[AWS 보안 자격 증명]]. 자료: 문서가 액세스 키를 "long-term credentials for an IAM user or the AWS account root user"라고 정의한다.
- 관련: [[AWS CLI]]. 자료: 같은 문서가 액세스 키로 AWS CLI 요청에 서명한다고 쓴다.
- 관련: [[IAM 사용자]]. 자료: 같은 문장이 IAM 사용자의 자격 증명이라고 쓴다.

## 키워드 출처
- vault#36 교안 키워드 `access-key`, `long-term-access-key`. 교안 키워드 둘을 이 노트 하나로 합쳤다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
