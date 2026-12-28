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
url: https://huggingface.co/docs/hub/storage-buckets
creator: ["Hugging Face"]
claim: "Hugging Face Hub의 Storage Buckets는 Xet 저장 백엔드 위에서 S3와 비슷한 객체 저장을 주는 저장소 유형으로, Git 저장소와 달리 버전이 없고 덮어쓸 수 있다."
checked: 2026-12-28
---
# Storage Buckets(Hugging Face)

> 한 줄 요약: Hugging Face Hub의 Storage Buckets는 Xet 저장 백엔드 위에서 S3와 비슷한 객체 저장을 주는 저장소 유형으로, Git 저장소와 달리 버전이 없고 덮어쓸 수 있다.

## 출처
- Hugging Face Hub 문서의 「Storage Buckets」다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://huggingface.co/docs/hub/storage-buckets, 2026-12-28

## 핵심
1. 버킷은 버전이 없고 바꿀 수 있는 저장소로 학습 체크포인트, 로그, 중간 산출물처럼 버전 관리가 필요 없는 파일에 맞춘다 (https://huggingface.co/docs/hub/storage-buckets#storage-buckets)
2. 모든 사용자와 조직이 쓸 수 있다 (https://huggingface.co/docs/hub/storage-buckets#storage-buckets)
3. 다른 저장소처럼 만드는 데 비용이 없고 무료 저장 허용량이 있다. 넘는 사용은 hf.co/storage를 본다 (https://huggingface.co/docs/hub/storage-buckets#pricing)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
