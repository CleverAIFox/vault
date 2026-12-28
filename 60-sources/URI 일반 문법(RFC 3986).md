---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc3986.html
creator: ["T. Berners-Lee", "R. Fielding", "L. Masinter"]
claim: RFC 3986은 URI를 추상적이거나 물리적인 자원을 식별하는 짧은 문자열로 정의하고, URL은 자원을 식별할 뿐 아니라 주 접근 방법을 적어 위치를 찾게 하는 URI의 부분집합이라고 적는다.
checked: 2026-12-28
---
# URI 일반 문법(RFC 3986)

> 한 줄 요약: URI의 일반 문법을 정한 IETF 표준. URI, URL, URN의 관계도 적는다.

## 출처
- T. Berners-Lee, R. Fielding, L. Masinter. 「Uniform Resource Identifier (URI): Generic Syntax」. RFC 3986, STD 66, 2005-01.
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc3986.html 초록, 1.1절, 1.1.3절(2026-12-28, 보조 에이전트가 읽고 보고)

## 핵심
1. Abstract, 1.1: 추상적이거나 물리적인 자원을 식별하는 짧은 문자열.
2. 1.1.3 URI, URL, and URN: 자원을 식별할 뿐 아니라 주 접근 방법(예: 네트워크 위치)을 적어 그 자원을 찾게 하는 URI의 부분집합.
3. 3.5. Fragment(https://www.rfc-editor.org/rfc/rfc3986.html#section-3.5): 주 자원에 대한 참조와 추가 식별 정보로 2차 자원을 간접 식별하게 하는 URI 구성 요소로, 숫자 기호(#)로 시작해 URI 끝에서 끝난다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[URI]], [[URL]]
- vault#36 2차에서 정의 근거로 더 쓴 개념 노트: [[조각 식별자]]
