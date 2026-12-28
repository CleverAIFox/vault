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
url: https://huggingface.co/docs/hub/storage-limits
creator: ["Hugging Face"]
claim: "Hugging Face Hub의 저장 한도는 버킷을 포함한 모든 저장소 유형에 적용되며, 무료 사용자와 조직의 비공개 저장은 100GB다."
checked: 2026-12-28
---
# Hub 저장 한도(Hugging Face)

> 한 줄 요약: Hugging Face Hub의 저장 한도는 버킷을 포함한 모든 저장소 유형에 적용되며, 무료 사용자와 조직의 비공개 저장은 100GB다.

## 출처
- Hugging Face Hub 문서의 「Storage limits」다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://huggingface.co/docs/hub/storage-limits, 2026-12-28

## 핵심
1. 저장 한도와 정책은 모델, 데이터셋, 버킷 등 모든 저장소 유형에 적용된다 (https://huggingface.co/docs/hub/storage-limits#storage-limits)
2. 무료 사용자·조직: 공개 저장은 best-effort, 비공개 저장은 100GB다 (https://huggingface.co/docs/hub/storage-limits#storage-plans)
3. PRO와 Team·Enterprise 조직은 비공개 저장 1TB(조직은 좌석당 1TB)를 포함하고, 넘으면 기본 $18/TB/월로 사용량만큼 낸다 (https://huggingface.co/docs/hub/storage-limits#private-storage-pay-as-you-go)
4. 저장소별 제한·권고 절은 Storage Buckets에는 적용되지 않는다 (https://huggingface.co/docs/hub/storage-limits#repository-limitations-and-recommendations)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.
- 무료 비공개 저장 100GB는 이 쪽에만 숫자로 있고, [[Storage Buckets(Hugging Face)]]는 숫자 없이 무료 저장 허용량이라고만 한다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
