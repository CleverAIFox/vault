---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["streaming response"]
en_label: "streaming response (OpenAI API)"
definition: "OpenAI API가 기본으로 모델의 전체 출력을 다 만든 뒤 한 번의 HTTP 응답으로 보내는 것과 달리, 모델이 전체 응답을 계속 생성하는 동안 출력의 앞부분부터 출력하거나 처리하기 시작하게 하는 응답 방식이다."
scope_note: "같은 안내서는 server-sent events(SSE) 위의 HTTP 스트리밍(stream=true)을 다룬다."
broader_generic: ["[[방법]]"]
prerequisites: ["[[HTTP]]"]
derives_from: ["[[OpenAI 스트리밍 응답 안내서(OpenAI)]]"]
---
# 스트리밍 응답(OpenAI API)

> 한 줄 요약: 모델 출력을 다 만들기 전에 앞부분부터 받아 쓰는 응답 방식.

## 정의
- OpenAI API가 기본으로 모델의 전체 출력을 다 만든 뒤 한 번의 HTTP 응답으로 보내는 것과 달리, 모델이 전체 응답을 계속 생성하는 동안 출력의 앞부분부터 출력하거나 처리하기 시작하게 하는 응답 방식이다. [[OpenAI 스트리밍 응답 안내서(OpenAI)]]의 「Streaming API responses」 항목을 우리말로 옮겼다(https://developers.openai.com/api/docs/guides/streaming-responses).

## 헷갈리는 것·비교
- 같은 안내서는 server-sent events(SSE) 위의 HTTP 스트리밍(stream=true)을 다룬다.

## 관계
- 먼저 알 것: [[HTTP]]. 정의 견줌: 정의가 기본 방식을 한 번의 HTTP 응답으로 견주어 설명한다.
- 상위(종류): [[방법]]. 정의 견줌: 정의가 「…응답 방식이다」로 끝나, 뼈대가 「~방법·방식」으로 정의된 노트를 모으는 방법의 종류다.

## 키워드 출처
- vault#36 교안 키워드 `streaming-response`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
