---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://fastapi.tiangolo.com/
creator: ["Sebastián Ramírez", "FastAPI 기여자"]
claim: "FastAPI의 기능(자동 문서, 미들웨어, HTTPException, 경로 동작 데코레이터)을 설명한다."
checked: 2026-12-28
---
# FastAPI 문서(FastAPI)

> 한 줄 요약: FastAPI의 기능(자동 문서, 미들웨어, HTTPException, 경로 동작 데코레이터)을 설명한다.

## 출처
- 웹 문서(2026-12-28 접속)
- 읽은 곳: https://fastapi.tiangolo.com/features/, https://fastapi.tiangolo.com/tutorial/middleware/, https://fastapi.tiangolo.com/tutorial/handling-errors/, https://fastapi.tiangolo.com/tutorial/first-steps/ (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Features > Automatic docs(https://fastapi.tiangolo.com/features/#automatic-docs): FastAPI가 OpenAPI에 바탕을 두기 때문에 갖추는, 대화형 API 문서와 탐색용 웹 사용자 인터페이스다. 기본으로 둘이 들어 있다: 브라우저에서 API를 탐색·호출·시험하는 Swagger UI와 대안 문서인 ReDoc.
2. Tutorial - Middleware(https://fastapi.tiangolo.com/tutorial/middleware/#middleware): 모든 요청을 특정 경로 동작이 처리하기 전에 다루고, 모든 응답을 돌려주기 전에 다루는 함수다.
3. Tutorial - Handling Errors > Use HTTPException(https://fastapi.tiangolo.com/tutorial/handling-errors/#use-httpexception): API에 관련된 데이터를 더 가진 보통의 Python 예외로, 클라이언트에 오류를 담은 HTTP 응답을 돌려줄 때 쓴다.
4. Tutorial - First Steps > Define a path operation decorator(https://fastapi.tiangolo.com/tutorial/first-steps/#define-a-path-operation-decorator): 바로 아래 함수가 어떤 경로와 동작으로 오는 요청을 맡는지 FastAPI에 알리는 데코레이터다(예: @app.get("/")는 경로 /와 get 동작).

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[자동 API 문서(FastAPI)]], [[미들웨어(FastAPI)]], [[HTTPException(FastAPI)]], [[경로 동작 데코레이터(FastAPI)]]
