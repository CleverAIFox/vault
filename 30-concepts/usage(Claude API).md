---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/computing-methodologies"]
tags: []
en_label: "usage (Claude API)"
definition: "과금과 요청 한도에 쓰이는 사용량으로, Anthropic API는 토큰이 시스템의 바탕 비용을 나타내므로 토큰 수로 과금하고 요청 한도를 매긴다."
scope_note: "같은 문서는 요청의 전체 입력 토큰이 input_tokens, cache_creation_input_tokens, cache_read_input_tokens의 합이라고 적는다."
no_broader: "정의의 상위어 「사용량」을 다룬 개념 노트가 없다."
prerequisites: ["[[토큰(언어 모델)]]"]
related: ["[[요청 제한]]"]
derives_from: ["[[Claude API 참조(Anthropic)]]"]
---
# usage(Claude API)

> 한 줄 요약: 과금과 요청 한도에 쓰는 토큰 사용량이다.

## 정의
- 과금과 요청 한도에 쓰이는 사용량으로, Anthropic API는 토큰이 시스템의 바탕 비용을 나타내므로 토큰 수로 과금하고 요청 한도를 매긴다. [[Claude API 참조(Anthropic)]]의 「Create a Message > Returns > usage」 항목을 우리말로 옮겼다(https://platform.claude.com/docs/en/api/messages/create).

## 헷갈리는 것·비교
- 같은 문서는 요청의 전체 입력 토큰이 input_tokens, cache_creation_input_tokens, cache_read_input_tokens의 합이라고 적는다.

## 관계
- 먼저 알 것: [[토큰(언어 모델)]]. 자료: Create a Message 문서의 usage 설명이 'Anthropic's API bills and rate-limits by token counts'라고 적어 토큰을 알아야 한다.
- 관련: [[요청 제한]]. 자료: 같은 설명이 API가 토큰 수로 요청 한도를 매긴다(rate-limits by token counts)고 적는다.
- 상위 없음: 정의의 상위어 「사용량」을 다룬 개념 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `token-usage`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
