---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["Hypertext Transfer Protocol"]
en_label: Hypertext Transfer Protocol
definition: 분산·협업 하이퍼텍스트 정보 시스템을 위한 무상태 응용 계층 프로토콜.
related: ["[[URI]]", "[[필터(서블릿)]]", "[[서블릿 API]]", "[[HTTP 쿠키]]", "[[REST]]", "[[월드 와이드 웹]]"]
derives_from: ["[[HTTP 의미론(RFC 9110)]]"]
---
# HTTP

> 한 줄 요약: 웹에서 요청과 응답을 주고받는 프로토콜이다.

## 정의
- 분산·협업 하이퍼텍스트 정보 시스템을 위한 무상태 응용 계층 프로토콜. [[HTTP 의미론(RFC 9110)]]의 「Abstract」 항목을 우리말로 옮겼다.

## 관계
- 하위(부분): [[ETag]]. 정의 견줌: ETag는 HTTP 응답의 헤더 필드로만 있다
- 하위(부분): [[HTTP 메서드]]. 정의 견줌: 메서드는 HTTP 요청의 한 부분으로만 있다. 종류 관계가 아니라 부분 관계다
- 하위(부분): [[HTTP 상태 코드]]. 정의 견줌: 상태 코드는 HTTP 응답의 한 부분으로만 있다
- 하위(부분): [[HTTP 캐싱]]. 자료: 초록이 이 문서가 HTTP의 캐시와 캐시 동작을 제어하는 헤더 필드를 정의한다고 적는다.
- 하위(부분): [[콘텐츠 협상]]. 자료: 같은 절이 'HTTP provides mechanisms for content negotiation'이라고 적는다.
- 이것을 먼저 알아야 하는 것: [[사이트 간 요청 위조]]. 자료: MDN CSRF 항목의 정의가 HTTP 요청을 써서 공격을 설명한다.
- 이것을 먼저 알아야 하는 것: [[캐시(HTTP)]]. 자료: MDN Cache 항목의 정의가 HTTP 응답과 요청으로 설명된다.
- 관련: [[HTTP 쿠키]]. 자료: 초록이 쿠키를 무상태인 HTTP 위에서 상태 있는 세션을 유지하게 하는 것으로 설명한다.
- 관련: [[REST]]. 정의 견줌: 둘 다 분산 하이퍼미디어(하이퍼텍스트) 정보 시스템을 대상으로 하며, REST는 웹 아키텍처의 바탕이 되는 제약을 서술한다.
- 관련: [[URI]]. 정의 견줌: HTTP 요청은 대상 자원을 URI로 가리킨다
- 관련: [[서블릿 API]]. 자료: 정의가 HTTP 요청과 응답을 처리하는 API라고 적는다.
- 관련: [[월드 와이드 웹]]. 자료: MDN 항목이 HTTP를 서버와 클라이언트 사이 데이터 전송을 맡는 웹의 구성 요소로 든다.
- 관련: [[필터(서블릿)]]. 정의 견줌: 정의가 HTTP 요청·응답과 헤더 정보를 바꾸는 코드라고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `http`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
