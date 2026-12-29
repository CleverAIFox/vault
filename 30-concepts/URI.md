---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["통합 자원 식별자"]
en_label: Uniform Resource Identifier
definition: 추상적이거나 물리적인 자원을 식별하는 짧은 문자열.
broader_generic: ["[[식별자]]"]
related: ["[[HTTP]]"]
derives_from: ["[[URI 일반 문법(RFC 3986)]]"]
---
# URI

> 한 줄 요약: 자원을 가리키는 식별 문자열이다.

## 정의
- 추상적이거나 물리적인 자원을 식별하는 짧은 문자열. [[URI 일반 문법(RFC 3986)]]의 「Abstract, 1.1」 항목을 우리말로 옮겼다.

## 헷갈리는 것·비교
- RFC 3986은 앞으로의 명세가 URL·URN보다 일반 용어 URI를 쓰라고 권한다.

## 관계
- 하위(종류): [[URL]]. 자료: URL을 「URI의 부분집합」으로 정의한다
- 하위(부분): [[조각 식별자]]. 자료: 정의가 'The fragment identifier component of a URI'라고 URI의 구성 요소로 적는다.
- 관련: [[HTTP]]. 정의 견줌: HTTP 요청은 대상 자원을 URI로 가리킨다
- 이것을 먼저 알아야 하는 것: [[라우팅(Express)]]. 자료: 정의가 엔드포인트를 URI로 설명한다.
- 이것을 먼저 알아야 하는 것: [[XML 네임스페이스]]. 자료: 정의 문장이 XML 네임스페이스를 URI 참조로 식별한다고 적어 URI를 먼저 알아야 한다.
- 상위(종류): [[식별자]]. 자료: RFC 3986 1.1절이 URI를 식별자라고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `uri`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
