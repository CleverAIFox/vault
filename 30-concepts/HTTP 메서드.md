---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["요청 메서드", "request method"]
en_label: HTTP request method
definition: 요청의 뜻을 정하는 주된 표시. 클라이언트가 요청한 목적과 성공했을 때 기대하는 결과를 나타낸다. 정의된 뜻이 사실상 읽기 전용이면 안전한 메서드, 같은 요청을 여러 번 보낸 효과가 한 번 보낸 것과 같으면 멱등 메서드다.
broader_partitive: ["[[HTTP]]"]
related: ["[[HTTP 상태 코드]]", "[[지수 백오프]]", "[[멱등성]]", "[[멱등 키]]"]
derives_from: ["[[HTTP 의미론(RFC 9110)]]"]
---
# HTTP 메서드

> 한 줄 요약: 요청이 무엇을 하려는지 나타내는 GET·POST 같은 표시다.

## 정의
- 요청의 뜻을 정하는 주된 표시. 클라이언트가 요청한 목적과 성공했을 때 기대하는 결과를 나타낸다. 정의된 뜻이 사실상 읽기 전용이면 안전한 메서드, 같은 요청을 여러 번 보낸 효과가 한 번 보낸 것과 같으면 멱등 메서드다. [[HTTP 의미론(RFC 9110)]]의 「9.1 Overview」 항목을 우리말로 옮겼다.

## 세부
- 멱등 메서드: 이 명세가 정의한 메서드 가운데 PUT, DELETE와 안전한 메서드가 멱등이다(RFC 9110 9.2.2절).
- 멱등 메서드를 따로 구별하는 까닭: 응답을 읽기 전에 통신이 끊기면 요청을 자동으로 다시 보낼 수 있다. 다시 보내도 의도한 효과가 같기 때문이다. 멱등이 아닌 메서드(예: POST)는 원래 요청이 처리되지 않았음을 알 방법이 없으면 자동으로 다시 보내지 않아야 한다(SHOULD NOT, 같은 절). 근거는 [[HTTP 의미론(RFC 9110)]], 2026-12-28 원문 확인(vault#214).

## 관계
- 상위(부분): [[HTTP]]. 정의 견줌: 메서드는 HTTP 요청의 한 부분으로만 있다. 종류 관계가 아니라 부분 관계다
- 관련: [[HTTP 상태 코드]]. 정의 견줌: 요청은 메서드로 목적을 밝히고 응답은 상태 코드로 결과를 알린다
- 관련: [[지수 백오프]]. 정의 견줌: 멱등 메서드는 다시 보내도 효과가 같아 재시도 간격을 늘리며 다시 보낼 수 있다
- 이것을 먼저 알아야 하는 것: [[경로 동작 데코레이터(FastAPI)]]. 자료: FastAPI 문서가 「Operation here refers to one of the HTTP methods」라 적는다.
- 이것을 먼저 알아야 하는 것: [[라우팅(Express)]]. 자료: 같은 쪽이 라우팅을 HTTP 메서드에 대응하는 Express app 객체의 메서드로 정의한다고 적는다.
- 관련: [[멱등성]]. 자료: HTTP 메서드 노트 정의가 같은 요청을 여러 번 보낸 효과가 한 번 보낸 것과 같으면 멱등 메서드라고 적는다.
- 관련: [[멱등 키]]. 자료: can be used to make non-idempotent HTTP methods such as POST or PATCH fault-tolerant(IETF 초안 Abstract).

## 키워드 출처
- vault#36 교안 키워드 `http-method`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
