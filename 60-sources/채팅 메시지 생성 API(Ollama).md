---
type: source
created: 2026-12-30
area: [construction]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.ollama.com/api/chat
creator: [Ollama]
claim: Ollama의 POST /api/chat은 모델 이름과 대화 기록을 받아 다음 assistant 메시지를 만들며, 스트리밍이 기본으로 켜져 있고, format으로 json이나 JSON 스키마를, options로 temperature 같은 생성 설정을, think로 생각 출력을 정하며, 응답에 message.content와 토큰 수(prompt_eval_count, eval_count)를 준다.
checked: 2026-12-30
---
# 채팅 메시지 생성 API(Ollama)

> 한 줄 요약: 로컬 Ollama 서버에서 대화의 다음 메시지를 만드는 `POST /api/chat` 엔드포인트의 요청 본문과 응답 필드를 적은 공식 API 참조다.

## 출처
- 원제: Generate a chat message - Ollama
- 저자·기관: Ollama
- 판/날짜: 쪽에 판과 날짜가 없다. 이 쪽은 `https://docs.ollama.com/openapi.yaml`에서 만들어지고, 그 OpenAPI 문서의 `info.version`은 0.1.0이다. 이것이 Ollama 프로그램의 판인지는 문서에 없다(확인 필요).
- 읽은 곳: https://docs.ollama.com/api/chat 전체(예시 요청·응답, Body, Response)와, 접힌 하위 속성을 보려고 같은 사이트의 https://docs.ollama.com/openapi.yaml 의 `ChatRequest`, `ChatMessage`, `ModelOptions`, `ThinkValue`, `ChatResponse` 정의(2026-12-30 읽음)
- 종류: 공식 문서(도구 API 참조). 이 도구의 동작의 근거로만 쓴다. 더 좋은 자료: 도구 동작은 이 문서가 원자료다.

## 핵심
1. `POST /api/chat`은 사용자와 assistant 사이 대화의 다음 메시지를 만든다. 예시는 `http://localhost:11434/api/chat`으로 보낸다(머리말, 예시).
2. 요청 본문에서 `model`(모델 이름)과 `messages`(대화 기록 배열)는 반드시 넣는다. 메시지마다 `role`(system, user, assistant, tool)과 `content`가 필수이고, 이미지(`images`, base64)와 `tool_calls`를 더할 수 있다(Body, openapi.yaml의 ChatMessage).
3. `format`은 응답 형식이며 `json` 또는 JSON 스키마(객체)다(Body).
4. `options`는 생성을 다루는 실행 설정이다. 그 안에 `seed`, `temperature`(높을수록 무작위), `top_k`, `top_p`, `min_p`, `stop` 등이 있다(Body, openapi.yaml의 ModelOptions).
5. `stream`은 참·거짓이고 기본값은 `true`다(Body).
6. `think`는 모델의 생각 출력을 정한다. `true`는 생각을 요청하고 `false`는 생각 출력을 끄며 `null`은 모델 기본값을 쓴다. 문자열 값은 모델마다 정하고 `/api/show`가 알려 주는 이름과 정확히 같아야 한다. 숫자는 받지 않는다(Body, ThinkValue).
7. 그 밖에 `tools`(모델이 부를 수 있는 함수 도구), `keep_alive`(예: `5m`, `0`이면 바로 내림), `logprobs`, `top_logprobs`가 있다(Body).
8. 응답: `model`, `created_at`, `message`(`role`은 늘 assistant, `content`, `think`가 켜졌을 때의 `thinking`, `tool_calls`, `images`), `done`, `done_reason`, 나노초 단위의 `total_duration`·`load_duration`·`prompt_eval_duration`·`eval_duration`, 프롬프트 토큰 수 `prompt_eval_count`, 캐시에서 읽은 프롬프트 토큰 수 `prompt_eval_cached_count`, 생성한 토큰 수 `eval_count`, `logprobs`가 있다(Response, openapi.yaml의 ChatResponse).

## 어디에 쓸까
- aind ADR-0027(사람 판정 틀), aind#29: 로컬 모델(gemma4:12b-it-qat, gpt-oss:20b)로 판정을 먼저 돌릴 때 부르는 API의 근거. `stream: false`, `format`, `options.temperature`, `think`, 응답의 `message.content`와 토큰 수를 쓴다.
