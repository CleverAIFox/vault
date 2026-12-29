---
type: concept
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy", "ccs/networks"]
tags: []
alt_labels: ["JWT", "JSON Web Token"]
en_label: "JSON Web Token"
definition: "클레임 집합을 JWS나 JWE로 부호화한 JSON 객체로 나타내, 그 클레임에 디지털 서명이나 MAC을 붙이거나 암호화할 수 있게 한 문자열이다."
scope_note: "초록은 JWT를 두 당사자 사이에 전달할 클레임을 나타내는 간결하고 URL에 안전한 수단으로 설명한다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「문자열」(일반)에 해당하는 노트가 없다. 문자열(Python)은 Python 자료형이라 다르다."
prerequisites: ["[[JSON]]"]
derives_from: ["[[JSON 웹 토큰(RFC 7519)]]"]
---
# JSON 웹 토큰

> 한 줄 요약: 서명하거나 암호화한 JSON 클레임을 담은, URL에 실을 수 있는 짧은 문자열이다.

## 정의
- 클레임 집합을 JWS나 JWE로 부호화한 JSON 객체로 나타내, 그 클레임에 디지털 서명이나 MAC을 붙이거나 암호화할 수 있게 한 문자열이다. [[JSON 웹 토큰(RFC 7519)]]의 「2. Terminology: JSON Web Token (JWT)」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc7519.html#section-2).

## 헷갈리는 것·비교
- 초록은 JWT를 두 당사자 사이에 전달할 클레임을 나타내는 간결하고 URL에 안전한 수단으로 설명한다.

## 관계
- 먼저 알 것: [[JSON]]. 자료: 정의가 클레임 집합을 JSON 객체로 나타낸다고 적는다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「문자열」(일반)에 해당하는 노트가 없다. 문자열(Python)은 Python 자료형이라 다르다.

## 키워드 출처
- vault#36 교안 키워드 `jwt`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
