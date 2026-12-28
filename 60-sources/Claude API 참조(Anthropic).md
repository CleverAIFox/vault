---
type: source
created: 2026-12-28
area: ["computing", "construction"]
subject: ["ccs/computing-methodologies"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://platform.claude.com/docs/en/api/messages/create
creator: ["Anthropic"]
claim: "Messages API의 입력 메시지는 role과 content를 갖고, 모델은 user와 assistant 차례가 번갈아 오는 대화에 맞춰 학습되었다."
checked: 2026-12-28
---
# Claude API 참조(Anthropic)

> 한 줄 요약: Messages API의 입력 메시지는 role과 content를 갖고, 모델은 user와 assistant 차례가 번갈아 오는 대화에 맞춰 학습되었다.

## 출처
- Claude API Reference, Create a Message(2026-12-28 접속)
- 읽은 곳: https://platform.claude.com/docs/en/api/messages/create (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Create a Message > messages(https://platform.claude.com/docs/en/api/messages/create): Claude Messages API에서 입력 메시지마다 내용과 함께 지녀야 하는 값으로, user와 assistant로 대화 차례를 나눈다. 모델은 user와 assistant 차례가 번갈아 오는 대화에 맞춰 학습되었고, 같은 역할이 이어진 차례는 하나로 합쳐진다.
2. Messages > Create a Message > system(https://platform.claude.com/docs/en/api/messages/create): Claude에게 특정 목표나 역할 지정 같은 맥락과 지시를 주는 방법으로, Messages API의 선택 매개변수 system(문자열 또는 TextBlockParam 배열)으로 넣는다.
3. Create a Message: Body max_tokens(https://platform.claude.com/docs/en/api/messages/create): Claude Messages API의 메시지 생성 요청 본문에 넣는 수 값으로, 멈추기 전에 생성할 토큰의 최대 수다. 모델은 이 최댓값에 이르기 전에 멈출 수 있다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[메시지 역할(Claude Messages API)]], [[시스템 프롬프트(Claude API)]], [[max_tokens(Claude API)]]
