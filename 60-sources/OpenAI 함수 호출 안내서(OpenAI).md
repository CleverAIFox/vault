---
type: source
created: 2026-12-28
area: ["computing", "construction"]
subject: ["ccs/computing-methodologies", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://platform.openai.com/docs/guides/function-calling
creator: ["OpenAI"]
claim: "OpenAI 모델이 함수 호출(도구 호출)로 외부 시스템과 데이터에 접근하는 방법을 설명한다."
checked: 2026-12-28
---
# OpenAI 함수 호출 안내서(OpenAI)

> 한 줄 요약: OpenAI 모델이 함수 호출(도구 호출)로 외부 시스템과 데이터에 접근하는 방법을 설명한다.

## 출처
- 웹 안내서
- 읽은 곳: https://platform.openai.com/docs/guides/function-calling (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Function calling(https://platform.openai.com/docs/guides/function-calling): OpenAI 모델이 외부 시스템과 연결하고 학습 데이터 밖의 데이터에 접근하게 하는 방식이다. 도구 호출(tool calling)이라고도 한다.
2. Tool calls - requests from the model to use tools(https://developers.openai.com/api/docs/guides/function-calling): 모델이 프롬프트를 살펴보고 그 지시를 따르려면 사용할 수 있게 해 둔 도구 가운데 하나를 호출해야 한다고 판단할 때 모델에서 받을 수 있는 특별한 종류의 응답이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[함수 호출(OpenAI API)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[도구 호출(OpenAI API)]]
