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
url: https://docs.oracle.com/en-us/iaas/Content/Identity/policyreference/objectstoragepolicyreference.htm
creator: ["Oracle"]
claim: "OCI Object Storage 정책에서 target.bucket.name 변수로 특정 버킷에 대한 접근을 제어할 수 있으며, 이 조건의 일치 비교는 대소문자를 구분하지 않는다."
checked: 2026-12-28
---
# Object Storage IAM 정책 참조(Oracle)

> 한 줄 요약: OCI Object Storage 정책에서 target.bucket.name 변수로 특정 버킷에 대한 접근을 제어할 수 있으며, 이 조건의 일치 비교는 대소문자를 구분하지 않는다.

## 출처
- OCI IAM 정책 참조의 Object Storage·Archive Storage 항목이다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.oracle.com/en-us/iaas/Content/Identity/policyreference/objectstoragepolicyreference.htm, 2026-12-28

## 핵심
1. target.bucket.name은 buckets와 objects 작업에 쓰는 문자열 변수로, 특정 버킷의 접근을 제어한다 (https://docs.oracle.com/en-us/iaas/Content/Identity/policyreference/objectstoragepolicyreference.htm#variables)
2. 조건 일치는 대소문자를 구분하지 않아 "BucketA" 조건이 "bucketA"에도 적용되므로, 자원 이름을 서로 다르게 짓는다 (https://docs.oracle.com/en-us/iaas/Content/Identity/policyreference/objectstoragepolicyreference.htm#variables)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
