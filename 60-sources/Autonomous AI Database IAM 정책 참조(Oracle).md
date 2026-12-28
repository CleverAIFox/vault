---
type: source
created: 2026-12-28
area: ["operations"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/adbpolicyreference.htm
creator: ["Oracle"]
claim: "OCI IAM 정책에서 request.operation 조건으로 Autonomous AI Database의 특정 API 작업만 허용할 수 있고, request.operation.actiontype으로 갱신 작업 안의 세부 변경(예: ADMIN 암호 변경)만 허용하거나 뺄 수 있다."
checked: 2026-12-28
---
# Autonomous AI Database IAM 정책 참조(Oracle)

> 한 줄 요약: OCI IAM 정책에서 request.operation 조건으로 Autonomous AI Database의 특정 API 작업만 허용할 수 있고, request.operation.actiontype으로 갱신 작업 안의 세부 변경(예: ADMIN 암호 변경)만 허용하거나 뺄 수 있다.

## 출처
- OCI IAM 정책 참조의 Autonomous AI Database 항목이다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/adbpolicyreference.htm, 2026-12-28

## 핵심
1. 권한 동사와 조건을 함께 써서 그룹에 더 잘게 나눈 작업을 줄 수 있다. 예: where request.operation = 'StartAutonomousDatabase' (https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/adbpolicyreference.htm#GUID-8F82FCB4-A130-447F-97FC-0C2FCADCEB42)
2. request.operation.actiontype은 updateAutonomousDatabase나 createAutonomousDatabase 안의 세부 작업을 가리킨다. = 'adminPassword'로 주면 ADMIN 암호 변경만 할 수 있고, != 'adminPassword'로 그것만 뺄 수 있다 (https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/adbpolicyreference.htm#supported-variables)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
