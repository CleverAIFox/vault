---
type: source
created: 2026-12-26
area: [security]
subject: [ccs/security-and-privacy]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
creator: ["Amazon Web Services"]
claim: 사람은 ID 공급자 연동으로, 작업 부하는 IAM 역할로 임시 자격 증명을 받아 AWS에 접근하고, 장기 자격 증명은 피할 수 없는 경우에만 MFA·갱신과 함께 쓰며, 권한은 최소 권한으로 좁힌다.
checked: 2026-12-26
---
# IAM 보안 모범 사례(AWS)

> 한 줄 요약: AWS IAM 사용자 안내서의 보안 모범 사례 14가지다. 핵심은 임시 자격 증명과 최소 권한이다.

## 출처
- 저자·기관: Amazon Web Services, AWS Identity and Access Management User Guide의 「Security best practices in IAM」
- 읽은 곳: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html, 공식 문서. 페이지 전체(14개 항목)를 읽었다(2026-12-26). 페이지에 마지막 수정일은 나오지 않는다. 각 항목이 가리키는 하위 문서는 읽지 않았다.

## 핵심
1. 사람: "Require your human users to use temporary credentials when accessing AWS." ID 공급자로 연동해 역할을 맡게 하고, 중앙 관리에는 IAM Identity Center를 권한다.
2. 작업 부하: AWS 컴퓨팅(EC2, Lambda)에서는 AWS가 역할의 임시 자격 증명을 넘겨주므로 IAM 사용자의 장기 자격 증명을 나눠 줄 필요가 없다. AWS 밖의 작업 부하("managed continuous integration and continuous delivery (CI/CD) platforms" 포함)도 IAM Roles Anywhere(X.509), `AssumeRoleWithSAML`, `AssumeRoleWithWebIdentity`(ID 공급자의 JWT) 등으로 임시 자격 증명을 받을 수 있다.
3. 장기 자격 증명은 예외다. 피할 수 없으면 MFA를 요구하고(가능하면 패스키·보안 키 같은 피싱 저항 MFA), 직원이 떠날 때처럼 필요할 때 액세스 키를 갱신하며, 마지막 사용 정보로 안전하게 지운다.

## 14개 항목(페이지 순서)
1. 사람은 ID 공급자 연동과 임시 자격 증명으로 접근
2. 작업 부하는 IAM 역할의 임시 자격 증명으로 접근
3. MFA 요구
4. 장기 자격 증명이 필요한 경우 액세스 키를 필요할 때 갱신. 예외 사례로 역할을 못 쓰는 작업 부하(WordPress 플러그인), IAM Identity Center를 지원하지 않는 외부 클라이언트, CodeCommit, Amazon Keyspaces를 든다.
5. 루트 사용자 자격 증명 보호
6. 최소 권한 적용. 넓게 시작해 쓰임이 굳으면 좁혀 갈 수 있다고 한다.
7. AWS 관리형 정책으로 시작해 최소 권한으로 옮기기. 관리형 정책은 모든 고객용이라 최소 권한이 아닐 수 있다.
8. IAM Access Analyzer로 CloudTrail 활동 기록에서 정책 생성
9. 안 쓰는 사용자·역할·권한·정책·자격 증명을 정기적으로 검토해 지우기
10. 정책 조건으로 접근을 더 좁히기(예: TLS 요구)
11. Access Analyzer로 공개·교차 계정 접근 확인
12. Access Analyzer 정책 검증(100개가 넘는 검사)
13. 여러 계정에 SCP·RCP로 권한 가드레일. 이것만으로는 권한을 주지 않는다.
14. 권한 경계로 계정 안의 권한 관리 위임

## 내 생각
- 2번이 CI/CD 같은 AWS 밖 작업 부하에 `AssumeRoleWithWebIdentity`를 직접 든다. GitHub Actions 쪽 설정은 [[GitHub Actions OIDC 연동(GitHub)]]에 있다.
- 같은 내용을 Well-Architected 쪽에서 적은 것이 [[임시 자격 증명 쓰기(AWS)]]다.
