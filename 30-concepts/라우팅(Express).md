---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["Express routing", "라우트 정의", "route definition"]
en_label: "routing (Express)"
definition: "애플리케이션의 엔드포인트(URI)가 클라이언트 요청에 어떻게 응답하는지를 가리킨다."
no_broader: "정의가 「…응답하는지를 가리킨다」로 상위어를 말하지 않는다."
prerequisites: ["[[URI]]", "[[HTTP 메서드]]"]
derives_from: ["[[Express 문서(Express)]]"]
---
# 라우팅(Express)

> 한 줄 요약: 어떤 주소와 메서드의 요청에 어떤 처리기가 응답할지 정하는 일.

## 정의
- 애플리케이션의 엔드포인트(URI)가 클라이언트 요청에 어떻게 응답하는지를 가리킨다. [[Express 문서(Express)]]의 「Guide, Routing」 항목을 우리말로 옮겼다(https://expressjs.com/en/guide/routing.html).

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| 라우트 정의 | route definition | app.METHOD(PATH, HANDLER) 구조를 가진다. app은 express 인스턴스, METHOD는 소문자로 쓴 HTTP 요청 메서드, PATH는 서버의 경로, HANDLER는 라우트가 맞을 때 실행되는 함수다. | [[Express 문서(Express)]] 「Getting started, Basic routing」 https://expressjs.com/en/starter/basic-routing.html | `route-definition` |

## 관계
- 먼저 알 것: [[URI]]. 자료: 정의가 엔드포인트를 URI로 설명한다.
- 먼저 알 것: [[HTTP 메서드]]. 자료: 같은 쪽이 라우팅을 HTTP 메서드에 대응하는 Express app 객체의 메서드로 정의한다고 적는다.
- 상위 없음: 정의가 「…응답하는지를 가리킨다」로 상위어를 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `routing`, `route-definition`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
