---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["최대 토큰(Claude API)"]
en_label: "max_tokens"
definition: "Claude Messages API의 메시지 생성 요청 본문에 넣는 수 값으로, 멈추기 전에 생성할 토큰의 최대 수다. 모델은 이 최댓값에 이르기 전에 멈출 수 있다."
scope_note: "같은 항목은 이 한도가 요청한 모델의 호출마다 적용되며, 서버 도구를 쓰는 요청은 모델을 여러 번 부를 수 있어 usage.output_tokens가 max_tokens를 넘을 수 있다고 적는다. 다른 회사 API의 같은 이름 매개변수는 다루지 않는다."
no_broader: "정의의 상위어는 요청 본문의 「값」(요청 매개변수)이다. 매개변수 노트는 함수 정의 안의 매개변수라 뜻이 달라 잇지 않고, Messages API 요청을 다룬 노트도 없다."
derives_from: ["[[Claude API 참조(Anthropic)]]"]
---
# max_tokens(Claude API)

> 한 줄 요약: 한 번의 응답에서 만들 토큰 수의 위쪽 한계다.

## 정의
- Claude Messages API의 메시지 생성 요청 본문에 넣는 수 값으로, 멈추기 전에 생성할 토큰의 최대 수다. 모델은 이 최댓값에 이르기 전에 멈출 수 있다. [[Claude API 참조(Anthropic)]]의 「Create a Message: Body max_tokens」 항목을 우리말로 옮겼다(https://platform.claude.com/docs/en/api/messages/create).

## 헷갈리는 것·비교
- 같은 항목은 이 한도가 요청한 모델의 호출마다 적용되며, 서버 도구를 쓰는 요청은 모델을 여러 번 부를 수 있어 usage.output_tokens가 max_tokens를 넘을 수 있다고 적는다. 다른 회사 API의 같은 이름 매개변수는 다루지 않는다.

## 관계
- 상위 없음: 정의의 상위어는 요청 본문의 「값」(요청 매개변수)이다. 매개변수 노트는 함수 정의 안의 매개변수라 뜻이 달라 잇지 않고, Messages API 요청을 다룬 노트도 없다.

## 키워드 출처
- vault#36 교안 키워드 `max-tokens`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
