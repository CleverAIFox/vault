---
type: source
created: 2026-12-29
area: [operations]
subject: [ccs/information-systems]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://cloud.google.com/storage/docs/retry-strategy
creator: ["Google Cloud"]
claim: Cloud Storage는 일시적 오류에만, 멱등하거나 조건이 맞아 멱등한 요청만 지터 있는 지수 백오프로 다시 보내라고 하며, 기본 재시도 한도와 동작은 도구와 클라이언트 라이브러리마다 다르다.
checked: 2026-12-29
---
# Cloud Storage 재시도 전략(Google Cloud)

> 한 줄 요약: 다시 보내도 안전한지는 응답(일시적 오류인가)과 요청의 멱등성 둘로 정하고, 멱등하지 않은 요청을 다시 보내면 경합과 뜻밖의 덮어쓰기·삭제가 날 수 있다는 Google Cloud Storage 공식 문서다.

## 출처
- 저자·기관: Google Cloud
- 판/날짜: Last updated 2026-12-14 UTC(쪽 아래)
- 읽은 곳: https://cloud.google.com/storage/docs/retry-strategy (Overview of retries, Response, Idempotency, Conditional idempotency, Idempotency of operations, Command line, Client libraries, Exponential backoff algorithm, Retry anti-patterns 절) (2026-12-29 읽음)
- 종류: 공식 문서. 더 좋은 자료: 원자료다(Cloud Storage와 그 라이브러리의 동작은 이 문서가 정한다). 지수 백오프와 지터 일반은 [[지수 백오프와 지터(AWS)]]가 있다.

## 핵심
1. 다시 보내도 안전한지는 받은 응답과 요청의 멱등성 두 가지로 정한다(Overview of retries).
2. 다시 보낼 만한 응답은 HTTP 408, 429, 5xx와 소켓 시간 초과, TCP 끊김이다. 권한·설정 같은 영구 오류는 바꾼 뒤에야 다시 보내는 의미가 있다(Response).
3. 멱등한 요청은 여러 번 해도 대상 자원의 최종 상태가 같다. 목록 요청은 늘 멱등하고, 새 Pub/Sub 알림 만들기는 성공할 때마다 새 ID를 만들어 결코 멱등하지 않다(Idempotency).
4. 다시 보낼 만한 응답을 받아도 멱등성을 따져야 한다. 멱등하지 않은 요청을 다시 보내면 경합 조건과 다른 충돌이 날 수 있다(Idempotency).
5. 조건부 멱등: 일부 요청은 선택 인자(전제 조건, ETag, ifGenerationMatch 등)를 넣을 때만 멱등하다. 조건이 맞을 때만 기본으로 다시 보낸다(Conditional idempotency, 표).
6. 재시도 한도는 도구마다 다르다. gcloud CLI는 잘린 이진 지수 백오프를 쓰고 기본 최대 재시도는 32번이다. C++ 라이브러리는 기본으로 멱등하지 않은 작업까지 모두 다시 보내고 재시도 시간은 15분까지다. Go는 기본 시도 횟수에 끝이 없고, 최대 지연 30초다. Java는 최대 시도 6번, 최대 지연 32초, 전체 50초다. Python은 최대 대기 60초, 기본 기한 120초다(Command line, Client libraries의 각 언어 표).
7. REST API를 직접 쓰면 지수 백오프로 자기 재시도를 만든다. 응답과 멱등성 기준을 모두 맞춘 요청은 대개 지터 있는 지수 백오프로 다시 보낸다(Exponential backoff algorithm).
8. 피할 것: 백오프 없이 곧바로 다시 보내기(연쇄 장애), 멱등하지 않은 작업을 조건 없이 다시 보내기(뜻밖의 덮어쓰기·삭제), 다시 보내도 소용없는 오류를 다시 보내기(Retry anti-patterns).

## 어디에 쓸까
- vault#239 자료 노트. 실패 기록 「오류를 실패로 단정함」에서 다시 보내기의 안전 조건 근거. [[지수 백오프]] 노트의 Cloud Storage 사례.
