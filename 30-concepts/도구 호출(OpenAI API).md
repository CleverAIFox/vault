---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["tool call", "function call"]
en_label: "tool call (OpenAI API)"
definition: "모델이 프롬프트를 살펴보고 그 지시를 따르려면 사용할 수 있게 해 둔 도구 가운데 하나를 호출해야 한다고 판단할 때 모델에서 받을 수 있는 특별한 종류의 응답이다."
no_broader: "정의의 상위어 「응답」(모델 응답)을 다룬 개념 노트가 없다."
related: ["[[함수 호출(OpenAI API)]]"]
prerequisites: ["[[프롬프트]]"]
derives_from: ["[[OpenAI 함수 호출 안내서(OpenAI)]]"]
---
# 도구 호출(OpenAI API)

> 한 줄 요약: 모델이 도구를 써야 한다고 판단해 돌려주는 특별한 응답.

## 정의
- 모델이 프롬프트를 살펴보고 그 지시를 따르려면 사용할 수 있게 해 둔 도구 가운데 하나를 호출해야 한다고 판단할 때 모델에서 받을 수 있는 특별한 종류의 응답이다. [[OpenAI 함수 호출 안내서(OpenAI)]]의 「Tool calls - requests from the model to use tools」 항목을 우리말로 옮겼다(https://developers.openai.com/api/docs/guides/function-calling).

## 헷갈리는 것·비교
- 「함수 호출(OpenAI API)」은 모델을 외부 시스템과 연결하는 방식 전체이고, 도구 호출은 그 흐름에서 모델이 돌려주는 개별 응답이다. 같은 안내서는 도구가 그 입력으로 만든 응답을 tool call output이라 따로 부른다.

## 관계
- 관련: [[함수 호출(OpenAI API)]]. 자료: 같은 안내서가 도구 호출 흐름(The tool calling flow)의 단계로 「Receive a tool call from the model」을 든다.
- 먼저 알 것: [[프롬프트]]. 정의 견줌: 정의가 「프롬프트」를 쓴다(모델이 프롬프트를 살펴보고 도구 호출을 판단한다).
- 상위 없음: 정의의 상위어 「응답」(모델 응답)을 다룬 개념 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `tool-call`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
