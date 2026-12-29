---
type: concept
created: 2026-12-28
area: ["computing", "construction"]
subject: ["ccs/computing-methodologies", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["function calling", "tool calling"]
en_label: "function calling (OpenAI API)"
definition: "OpenAI 모델이 외부 시스템과 연결하고 학습 데이터 밖의 데이터에 접근하게 하는 방식이다. 도구 호출(tool calling)이라고도 한다."
scope_note: "OpenAI API의 기능만 다룬다. 같은 안내서는 JSON 스키마로 정의하는 함수 도구와 자유 형식 글을 주고받는 사용자 정의 도구를 함께 설명한다."
broader_generic: ["[[방법]]"]
related: ["[[도구 호출(OpenAI API)]]"]
derives_from: ["[[OpenAI 함수 호출 안내서(OpenAI)]]"]
---
# 함수 호출(OpenAI API)

> 한 줄 요약: 모델이 앱이 정의한 함수(도구)를 불러 외부 시스템과 데이터를 쓰게 하는 기능이다.

## 정의
- OpenAI 모델이 외부 시스템과 연결하고 학습 데이터 밖의 데이터에 접근하게 하는 방식이다. 도구 호출(tool calling)이라고도 한다. [[OpenAI 함수 호출 안내서(OpenAI)]]의 「Function calling」 항목을 우리말로 옮겼다(https://platform.openai.com/docs/guides/function-calling).

## 헷갈리는 것·비교
- OpenAI API의 기능만 다룬다. 같은 안내서는 JSON 스키마로 정의하는 함수 도구와 자유 형식 글을 주고받는 사용자 정의 도구를 함께 설명한다.

## 관계
- 관련: [[도구 호출(OpenAI API)]]. 자료: 같은 안내서가 도구 호출 흐름(The tool calling flow)의 단계로 「Receive a tool call from the model」을 든다.
- 상위(종류): [[방법]]. 정의 견줌: 정의가 「…접근하게 하는 방식이다」로 끝난다.

## 키워드 출처
- vault#36 교안 키워드 `function-calling`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
