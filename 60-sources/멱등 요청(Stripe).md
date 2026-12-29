---
type: source
created: 2026-12-29
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.stripe.com/api/idempotent_requests
creator: ["Stripe"]
claim: Stripe API는 요청에 멱등 키를 붙이면 연결 오류 뒤에 같은 요청을 다시 보내도 객체를 둘 만들거나 갱신을 두 번 하지 않으며, API v1은 키를 적어도 24시간 지난 뒤 지운다.
checked: 2026-12-29
---
# 멱등 요청(Stripe)

> 한 줄 요약: Stripe API가 Idempotency-Key 머리 필드로 재시도를 한 번 한 것처럼 처리하는 방식과 그 기본값을 적은 공식 문서다.

## 출처
- 기관: Stripe.
- 원제: Idempotent requests(Stripe API Reference).
- 판/날짜: 쪽에 갱신 날짜가 보이지 않는다(확인 필요).
- 읽은 곳: 위 URL의 「Idempotent requests」 절 본문과 curl 예(2026-12-29 읽음).
- 종류: 공식 문서. Stripe API의 동작과 기본값의 근거로만 쓴다. 더 좋은 자료: 제품 동작은 이것이 원자료다. 일반 개념은 [[Idempotency-Key HTTP 헤더 필드(IETF 초안)]]를 쓴다.

## 핵심
1. 객체를 만들거나 갱신할 때 멱등 키를 쓰면, 연결 오류 뒤에 같은 요청을 다시 보내도 객체가 둘 생기거나 갱신이 두 번 되지 않는다(Idempotent requests).
2. API v1에서 Stripe는 엔드포인트 실행이 시작된 뒤 그 키로 온 첫 요청의 상태 코드와 본문을 저장한다. 같은 키의 재시도는 저장된 응답을 돌려주며, 500 오류도 그대로 돌려준다(같은 절).
3. API v2에서는 재시도가 성공한 작업을 되풀이하지 않는다. 실패했거나 일부만 된 작업은 가능하면 끝까지 다시 해서 갱신된 응답을 돌려주고, 그럴 수 없으면 까닭을 적은 오류를 돌려준다(같은 절).
4. 멱등 키는 클라이언트가 만들고, 서버는 같은 요청의 뒤따른 재시도를 알아보는 데 쓴다. V4 UUID나 충돌을 피할 만큼 엔트로피가 있는 무작위 문자열을 권한다. 키는 255자까지다. 이메일 주소 같은 민감한 데이터를 키로 쓰지 말라고 한다(같은 절).
5. API v1은 적어도 24시간 지난 키를 자동으로 지운다. 지운 뒤 같은 키를 다시 쓰면 새 요청으로 본다(같은 절).
6. 멱등 계층은 들어온 매개변수를 처음 요청과 견주고, 다르면 오류를 낸다(같은 절).
7. API v1은 엔드포인트 실행이 시작된 뒤에만 결과를 저장한다. 매개변수 검증에 실패했거나 동시에 실행 중인 다른 요청과 부딪친 요청은 결과를 저장하지 않으므로 다시 보낼 수 있다(같은 절).
8. API v1에서 POST 요청은 모두 멱등 키를 받는다. GET과 DELETE는 정의상 멱등이라 키를 보내도 효과가 없다(같은 절).
9. 예: `Idempotency-Key: <고유한 값>` 머리 필드를 붙인(문서의 예시 값은 비밀값 검사에 걸려 줄였다) POST /v1/customers 요청(curl 예).

## 어디에 쓸까
- vault#239 「멱등 키」 노트의 사례(Stripe의 키 보관 기간과 저장 시점). 정의 근거는 아니다.
