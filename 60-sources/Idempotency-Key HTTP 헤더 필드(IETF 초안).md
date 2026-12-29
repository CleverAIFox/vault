---
type: source
created: 2026-12-29
area: [architecture]
subject: [ccs/networks]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
creator: ["J. Jena", "S. Dalal", "D. Tishkin", "IETF HTTPAPI Working Group"]
claim: 멱등 키는 클라이언트가 만드는 고유한 값으로, 자원이 같은 요청의 뒤따른 재시도를 알아보는 데 쓰며, Idempotency-Key 요청 머리 필드가 이 값을 나른다.
checked: 2026-12-29
---
# Idempotency-Key HTTP 헤더 필드(IETF 초안)

> 한 줄 요약: POST, PATCH처럼 멱등이 아닌 HTTP 메서드를 결함에 견디게 하려고 멱등 키를 나르는 요청 머리 필드를 정하는 IETF 작업반 초안이다.

## 출처
- 저자·기관: J. Jena, S. Dalal, D. Tishkin. IETF HTTPAPI 작업반 문서(draft-ietf-httpapi-idempotency-key-header).
- 판/날짜: -09, 2026-11-21. 만료 2027-05-25. 목표 상태 Standards Track. datatracker의 IESG 상태는 「I-D Exists」다.
- 읽은 곳: https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/ (상태 쪽), https://www.ietf.org/archive/id/draft-ietf-httpapi-idempotency-key-header-09.txt 의 1절~2.7절(2026-12-29 읽음).
- 종류: 인터넷 초안(작업 중인 문서, preprint). 초안 스스로 「work in progress」로만 인용하라고 적는다. 더 좋은 자료: 멱등 키를 일반적으로 정의한 RFC는 아직 없다. 멱등 메서드 자체는 [[HTTP 의미론(RFC 9110)]] 9.2.2절이 원자료다. Stripe, AWS 문서는 자기 제품의 동작일 뿐이다. 이 초안이 RFC가 되면 그것으로 바꾼다.

## 핵심
1. 이 머리 필드는 POST, PATCH처럼 멱등이 아닌 HTTP 메서드를 결함에 견디게(fault-tolerant) 하는 데 쓸 수 있다(Abstract).
2. 수학과 컴퓨터 과학에서 멱등 연산은 처음 적용한 뒤로 여러 번 적용해도 결과가 더 바뀌지 않는 연산이다. RFC 9110에 따르면 OPTIONS, HEAD, GET, PUT, DELETE는 멱등이고 POST, PATCH는 아니다(1절).
3. POST 요청이 시간 초과되면 클라이언트는 자원이 만들어졌는지, 서버가 처리를 끝냈는지 모르고, 다시 보내도 되는지도 모른다(1절).
4. 멱등 키는 클라이언트가 만드는 고유한 값으로, 자원이 같은 요청의 뒤따른 재시도를 알아보는 데 쓴다. Idempotency-Key 요청 머리 필드가 이 값을 나른다(2절).
5. 키는 고유해야 하고(MUST), 요청 본문이 다른 요청에 다시 쓰면 안 된다(MUST NOT). UUID 같은 무작위 식별자를 권한다(RECOMMENDED)(2.2절).
6. 자원은 시간 기반 키를 요구해 만료된 키를 지울 수 있고(MAY), 만료 정책을 문서로 밝혀야 한다(SHOULD)(2.3절).
7. 자원은 요청 본문의 지문(fingerprint)을 키와 함께 저장해, 같은 키를 다른 요청에 다시 쓴 것을 알아낼 수 있다. 지문이 다르면 원래 요청의 결과를 돌려주지 않고 실패로 처리한다(2.4절).
8. 원래 요청이 끝난 뒤의 재시도에는 사용자의 의도대로 끝났다는 것과 맞는 응답을 돌려주고, 원래 요청이 아직 처리 중일 때 온 재시도에는 충돌 오류를 돌려준다(SHOULD)(2.6절).
9. 오류: 키가 필요한 연산에 키가 없으면 400, 같은 키를 다른 본문에 쓰면 422, 원래 요청이 처리 중이면 409를 돌려준다(SHOULD)(2.7절).

## 어디에 쓸까
- vault#239 「멱등 키」 개념 노트의 정의 근거(2절).
- 함께 볼 것: [[HTTP 메서드]], [[멱등 요청(Stripe)]], [[멱등 API로 재시도를 안전하게 하기(AWS)]].
