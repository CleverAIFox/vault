---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["role(Messages API)"]
en_label: "message role"
definition: "Claude Messages API에서 입력 메시지마다 내용과 함께 지녀야 하는 값으로, user와 assistant로 대화 차례를 나눈다. 모델은 user와 assistant 차례가 번갈아 오는 대화에 맞춰 학습되었고, 같은 역할이 이어진 차례는 하나로 합쳐진다."
scope_note: "Claude Messages API의 user·assistant 역할만 다룬다. 다른 회사 API의 역할은 따로 확인해야 한다."
no_broader: "정의의 상위어가 입력 메시지가 지니는 「값」이고, 메시지나 Messages API 요청을 다룬 개념 노트가 없다."
related: ["[[시스템 프롬프트(Claude API)]]"]
derives_from: ["[[Claude API 참조(Anthropic)]]"]
---
# 메시지 역할(Claude Messages API)

> 한 줄 요약: 메시지가 user 차례인지 assistant 차례인지 나타내는 값이다.

## 정의
- Claude Messages API에서 입력 메시지마다 내용과 함께 지녀야 하는 값으로, user와 assistant로 대화 차례를 나눈다. 모델은 user와 assistant 차례가 번갈아 오는 대화에 맞춰 학습되었고, 같은 역할이 이어진 차례는 하나로 합쳐진다. [[Claude API 참조(Anthropic)]]의 「Create a Message > messages」 항목을 우리말로 옮겼다(https://platform.claude.com/docs/en/api/messages/create).

## 헷갈리는 것·비교
- Claude Messages API의 user·assistant 역할만 다룬다. 다른 회사 API의 역할은 따로 확인해야 한다.

## 관계
- 관련: [[시스템 프롬프트(Claude API)]]. 자료: 같은 문서가 시스템 프롬프트를 넣으려면 messages의 역할이 아니라 최상위 system 매개변수를 쓰라고 적는다.
- 상위 없음: 정의의 상위어가 입력 메시지가 지니는 「값」이고, 메시지나 Messages API 요청을 다룬 개념 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `message-role`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
