---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
alt_labels: ["AWS security credentials", "접근 자격 증명(AWS)"]
en_label: "AWS security credentials"
definition: "AWS와 상호작용할 때 내가 누구이며 요청한 자원에 접근할 권한이 있는지 확인하려고 제시하는 정보이다. AWS는 이것으로 요청을 인증하고 인가한다."
scope_note: "루트 사용자, IAM Identity Center 사용자, 연동 주체, IAM 사용자 등 사용자 유형마다 자격 증명이 따로 있다. 장기 자격 증명과 임시 자격 증명으로 나뉜다."
no_broader: "정의의 상위어가 「정보」이고, AWS 문서가 이것을 자격 증명(RFC 4949)의 한 종류라고 말하지 않는다."
related: ["[[IAM 사용자]]", "[[인증]]", "[[인가]]"]
derives_from: ["[[IAM 사용 설명서(AWS)]]"]
---
# AWS 보안 자격 증명

> 한 줄 요약: AWS가 요청한 사람이 누구이고 권한이 있는지 확인하는 데 쓰는 정보.

## 정의
- AWS와 상호작용할 때 내가 누구이며 요청한 자원에 접근할 권한이 있는지 확인하려고 제시하는 정보이다. AWS는 이것으로 요청을 인증하고 인가한다. [[IAM 사용 설명서(AWS)]]의 「AWS security credentials」 항목을 우리말로 옮겼다(https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html).

## 헷갈리는 것·비교
- 루트 사용자, IAM Identity Center 사용자, 연동 주체, IAM 사용자 등 사용자 유형마다 자격 증명이 따로 있다. 장기 자격 증명과 임시 자격 증명으로 나뉜다.

## 관계
- 하위(종류): [[액세스 키(AWS)]]. 자료: 문서가 액세스 키를 "long-term credentials for an IAM user or the AWS account root user"라고 정의한다.
- 관련: [[IAM 사용자]]. 자료: 정의가 IAM 사용자는 이름과 자격 증명으로 이뤄진다고 쓴다.
- 관련: [[인가]]. 자료: 같은 문장이 요청을 인가한다고 쓴다.
- 관련: [[인증]]. 자료: 문서가 AWS는 보안 자격 증명으로 요청을 인증한다고 쓴다.
- 상위 없음: 정의의 상위어가 「정보」이고, AWS 문서가 이것을 자격 증명(RFC 4949)의 한 종류라고 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `access-credential`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
