---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/computing-methodologies", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["구조화된 출력", "Structured Outputs", "structured output"]
en_label: "Structured Outputs"
definition: "완료되었고 거부가 아닌 모델 출력을 사용자가 준 JSON 스키마에 맞도록 제한하는 것이다. 거부, 미완성 응답, API 오류와 스키마가 나타내지 못하는 업무 규칙 검증은 응용이 여전히 맡는다."
prerequisites: ["[[JSON]]"]
derives_from: ["[[OpenAI Structured Outputs 안내서(OpenAI)]]"]
---
# 구조화된 출력(OpenAI API)

> 한 줄 요약: 모델 출력을 주어진 JSON 스키마에 맞게 제한하는 OpenAI API 기능.

## 정의
- 완료되었고 거부가 아닌 모델 출력을 사용자가 준 JSON 스키마에 맞도록 제한하는 것이다. 거부, 미완성 응답, API 오류와 스키마가 나타내지 못하는 업무 규칙 검증은 응용이 여전히 맡는다. [[OpenAI Structured Outputs 안내서(OpenAI)]]의 「Structured model outputs」 항목을 우리말로 옮겼다(https://developers.openai.com/api/docs/guides/structured-outputs).

## 관계
- 먼저 알 것: [[JSON]]. 정의 견줌: 정의가 출력을 JSON 스키마에 맞춘다고 하므로 JSON을 먼저 알아야 한다.

## 키워드 출처
- vault#36 교안 키워드 `structured-output`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
