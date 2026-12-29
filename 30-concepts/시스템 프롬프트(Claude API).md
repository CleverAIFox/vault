---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["시스템 프롬프트", "system prompt"]
en_label: "system prompt"
definition: "Claude에게 특정 목표나 역할 지정 같은 맥락과 지시를 주는 방법으로, Messages API의 선택 매개변수 system(문자열 또는 TextBlockParam 배열)으로 넣는다."
no_broader: "정의의 「방법」은 원문 「a way of providing」의 일상어 뜻이고, 시스템 프롬프트는 매개변수 system에 넣는 값이라 방법 노트(성과를 이루는 수단)의 종류가 아니다."
related: ["[[메시지 역할(Claude Messages API)]]"]
derives_from: ["[[Claude API 참조(Anthropic)]]"]
---
# 시스템 프롬프트(Claude API)

> 한 줄 요약: Claude에게 목표·역할 같은 맥락과 지시를 주는 입력.

## 정의
- Claude에게 특정 목표나 역할 지정 같은 맥락과 지시를 주는 방법으로, Messages API의 선택 매개변수 system(문자열 또는 TextBlockParam 배열)으로 넣는다. [[Claude API 참조(Anthropic)]]의 「Messages > Create a Message > system」 항목을 우리말로 옮겼다(https://platform.claude.com/docs/en/api/messages/create).

## 헷갈리는 것·비교
- OpenAI API는 같은 자리에 developer 메시지와 instructions 매개변수를 둔다(별도 제품).

## 관계
- 관련: [[메시지 역할(Claude Messages API)]]. 자료: 같은 문서가 시스템 프롬프트를 넣으려면 messages의 역할이 아니라 최상위 system 매개변수를 쓰라고 적는다.
- 상위 없음: 정의의 「방법」은 원문 「a way of providing」의 일상어 뜻이고, 시스템 프롬프트는 매개변수 system에 넣는 값이라 방법 노트(성과를 이루는 수단)의 종류가 아니다.

## 키워드 출처
- vault#36 교안 키워드 `system-prompt`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
