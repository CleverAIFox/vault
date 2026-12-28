---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["path operation decorator"]
en_label: "path operation decorator"
definition: "바로 아래 함수가 어떤 경로와 동작으로 오는 요청을 맡는지 FastAPI에 알리는 데코레이터다(예: @app.get(\"/\")는 경로 /와 get 동작)."
scope_note: "FastAPI 문서는 path를 흔히 endpoint나 route라고도 부른다고 적는다. 키워드 「라우팅(FastAPI)」을 이 노트로 받는다."
broader_generic: ["[[데코레이터]]"]
prerequisites: ["[[HTTP 메서드]]"]
derives_from: ["[[FastAPI 문서(FastAPI)]]"]
---
# 경로 동작 데코레이터(FastAPI)

> 한 줄 요약: FastAPI에서 경로와 HTTP 메서드를 처리 함수에 잇는 데코레이터.

## 정의
- 바로 아래 함수가 어떤 경로와 동작으로 오는 요청을 맡는지 FastAPI에 알리는 데코레이터다(예: @app.get("/")는 경로 /와 get 동작). [[FastAPI 문서(FastAPI)]]의 「Tutorial - First Steps > Define a path operation decorator」 항목을 우리말로 옮겼다(https://fastapi.tiangolo.com/tutorial/first-steps/#define-a-path-operation-decorator).

## 헷갈리는 것·비교
- FastAPI 문서는 path를 흔히 endpoint나 route라고도 부른다고 적는다. 키워드 「라우팅(FastAPI)」을 이 노트로 받는다.

## 관계
- 상위(종류): [[데코레이터]]. 자료: FastAPI 문서가 @something 문법을 decorator라 하고 이것을 「path operation decorator」라 부른다.
- 먼저 알 것: [[HTTP 메서드]]. 자료: FastAPI 문서가 「Operation here refers to one of the HTTP methods」라 적는다.

## 키워드 출처
- vault#36 교안 키워드 `fastapi-routing`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
