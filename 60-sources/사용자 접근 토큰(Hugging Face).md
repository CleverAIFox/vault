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
url: https://huggingface.co/docs/hub/security-tokens
creator: ["Hugging Face"]
claim: "Hugging Face 사용자 접근 토큰은 fine-grained, read, write 역할로 나뉘며, fine-grained 토큰은 특정 자원에만 권한을 주어 유출 때 피해를 줄이므로 운영 환경에 권장된다."
checked: 2026-12-28
---
# 사용자 접근 토큰(Hugging Face)

> 한 줄 요약: Hugging Face 사용자 접근 토큰은 fine-grained, read, write 역할로 나뉘며, fine-grained 토큰은 특정 자원에만 권한을 주어 유출 때 피해를 줄이므로 운영 환경에 권장된다.

## 출처
- Hugging Face Hub 문서의 「User access tokens」다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://huggingface.co/docs/hub/security-tokens, 2026-12-28

## 핵심
1. 사용자 접근 토큰은 앱이나 노트북을 Hugging Face 서비스에 인증하는 권장 방법이다 (https://huggingface.co/docs/hub/security-tokens#what-are-user-access-tokens)
2. fine-grained 토큰은 특정 모델이나 특정 조직의 모델 같은 특정 자원에만 접근을 준다. 조직 저장소에는 조직 전체, 자원 그룹별, 저장소별 세 수준으로 권한을 줄 수 있다 (https://huggingface.co/docs/hub/security-tokens#what-are-user-access-tokens)
3. 새 토큰 양식 링크로 버킷 하나에 쓰기 권한만 가진 fine-grained 토큰을 미리 채울 수 있다 (https://huggingface.co/docs/hub/security-tokens#prefill-the-new-token-form-with-a-link)
4. 운영에는 fine-grained 토큰만 쓰라고 권한다. 유출 때 피해가 줄어든다 (https://huggingface.co/docs/hub/security-tokens#best-practices)
5. 1년 동안 쓰지 않은 토큰은 저절로 만료된다 (https://huggingface.co/docs/hub/security-tokens#expiration-of-unused-tokens)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
