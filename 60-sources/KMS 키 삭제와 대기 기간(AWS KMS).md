---
type: source
created: 2026-12-29
area: [security, operations]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html
creator: [Amazon Web Services]
claim: AWS KMS는 KMS 키 삭제에 7~30일(기본 30일)의 대기 기간을 강제하고 그동안 삭제를 취소할 수 있게 하며, 대기 기간이 끝나 키가 지워지면 그 키로 암호화한 데이터는 복호화할 수 없어 되살릴 수 없다.
checked: 2026-12-29
---
# KMS 키 삭제와 대기 기간(AWS KMS)

> 한 줄 요약: AWS KMS 키 삭제를 예약하고 대기 기간을 두는 방식, 취소, 지운 뒤 암호화된 데이터에 생기는 일을 적은 공식 문서다.

## 출처
- 원제: Delete an AWS KMS key; How unusable KMS keys affect data keys - AWS Key Management Service Developer Guide
- 저자·기관: Amazon Web Services
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: https://docs.aws.amazon.com/kms/latest/developerguide/deleting-keys.html 「Delete an AWS KMS key」, 「About the waiting period」, 「Special considerations」; https://docs.aws.amazon.com/kms/latest/developerguide/unusable-kms-keys.html (2026-12-29 읽음)
- 종류: 공식 문서(제품 문서). 이 제품의 동작의 근거로만 쓴다. 더 좋은 자료: 제품 동작은 이 문서가 원자료다. 키를 지워 데이터를 못 읽게 하는 일반 개념은 [[매체 소거 지침(NIST SP 800-88r2)]]을 쓴다.

## 핵심
1. KMS 키를 지우면 키 재료와 키의 모든 메타데이터가 지워지고 되돌릴 수 없다. 지운 뒤에는 그 키로 암호화한 데이터를 복호화할 수 없어 데이터를 되살릴 수 없다. 예외는 다중 리전 복제 키와, 가져온 키 재료를 쓴 비대칭·HMAC 키다(Delete an AWS KMS key).
2. 확실하지 않으면 삭제 대신 키를 비활성화하라고 권한다. 비활성 키는 다시 켤 수 있고 예약한 삭제는 취소할 수 있지만, 지운 키는 되살릴 수 없다. 삭제는 고객 관리형 키에만 예약할 수 있다. KMS는 삭제를 명시적으로 예약하고 필수 대기 기간이 끝나지 않으면 키를 지우지 않는다(같은 절).
3. KMS는 그 키로 만든 암호문의 수도 암호문도 저장하지 않으므로, 지우기 전에 과거 사용을 따로 알아내야 한다. 삭제 예약과 실제 삭제는 CloudTrail에 기록된다(같은 절).
4. 대기 기간은 7~30일로 정해야 하고 기본값은 30일이다. 실제 대기는 정한 것보다 최대 24시간 길 수 있다. 대기 중 키 상태는 Pending deletion이며 어떤 암호 연산에도 쓸 수 없고 키 재료 순환도 하지 않는다(About the waiting period).
5. 대기 기간이 끝나기 전에는 삭제를 취소해 키를 되찾을 수 있고, 끝난 뒤에는 취소할 수 없다. 대기 중 누가 키를 쓰려 하면 경고하는 CloudWatch 경보를 둘 수 있다. 기간이 끝나면 키, 별칭, 관련 메타데이터를 지운다(같은 절).
6. 비대칭 암호화 키는 공개 키를 KMS 밖에서 계속 쓸 수 있어, 삭제가 예약되거나 끝난 뒤에도 사용자가 알림 없이 암호문을 만들 수 있고 그 암호문은 복호화할 수 없다. 경보와 로그는 KMS 밖의 공개 키 사용을 잡지 못한다(Special considerations, Deleting asymmetric KMS keys).
7. 대칭 암호화 키를 지우면 남은 암호문은 모두 되살릴 수 없다. 같은 키 재료가 있어도 새 키로 복호화할 수 없는데, 키마다 고유한 메타데이터가 암호문에 암호학적으로 묶여 있기 때문이다(Special considerations, Deleting KMS keys with imported key material).
8. CloudHSM 키 저장소의 키는 대기 뒤 KMS에서 지우고 클러스터의 키 재료는 최선 노력으로 지우며, 클러스터 백업의 키 재료는 지우지 않는다. 영구히 지우려면 해당 백업을 모두 지워야 한다(Special considerations, Deleting KMS keys from an AWS CloudHSM key stores).
9. 키를 못 쓰게 되면(비활성화, 삭제 예약 등) 키 사용 요청은 거의 바로 실패하지만, 그 키로 암호화한 데이터 키와 그 데이터 키로 암호화한 데이터에 대한 영향은 키를 다시 쓸 때까지 늦춰진다. 예로 EC2에 붙은 EBS 볼륨은 붙어 있는 동안 계속 쓰이고, 떼었다 다시 붙일 때 실패한다(How unusable KMS keys affect data keys).

## 어디에 쓸까
- 삭제·보존 기간 설계의 근거: 되돌릴 수 없는 삭제 앞에 취소할 수 있는 대기 기간을 두는 사례, 키 삭제로 데이터를 못 읽게 하는 AWS의 동작.
- 사람 승인과 자동화 수준의 근거(aind): 되돌릴 수 없는 작업에 취소 창을 두는 제품 사례.
