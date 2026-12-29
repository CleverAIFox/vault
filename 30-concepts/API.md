---
type: concept
created: 2026-12-28
area: ["design", "construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["application programming interface", "응용 프로그래밍 인터페이스"]
en_label: "application programming interface"
definition: "외부 시스템이나 서비스의 기능 또는 데이터와 맞물리는 소프트웨어를 만드는 데 쓰는, 여러 형식의 함수, 프로토콜, 매개변수, 객체의 집합이다."
no_broader: "정의의 상위어가 「함수, 프로토콜, 매개변수, 객체의 집합」이라 인터페이스의 이름이나 별명이 아니고, SEVOCAB의 예시는 정의가 아니다."
related: ["[[Java 플랫폼]]"]
derives_from: ["[[SEVOCAB(ISO·IEC·IEEE 24765)]]"]
---
# API

> 한 줄 요약: 다른 시스템의 기능·데이터를 쓰는 소프트웨어를 만들 때 쓰는 함수·프로토콜 모음이다.

## 정의
- 외부 시스템이나 서비스의 기능 또는 데이터와 맞물리는 소프트웨어를 만드는 데 쓰는, 여러 형식의 함수, 프로토콜, 매개변수, 객체의 집합이다. [[SEVOCAB(ISO·IEC·IEEE 24765)]]의 「application programming interface (API) (1), ISO/IEC/IEEE 26514:2022, 3.1.6」 항목을 우리말로 옮겼다(https://pascal.computer.org/sev_display/search.action?term=application%20programming%20interface).

## 관계
- 이것을 먼저 알아야 하는 것: [[자동 API 문서(FastAPI)]]. 정의 견줌: 정의가 API 문서와 API 호출을 다루므로 API를 먼저 알아야 한다.
- 하위(종류): [[문서 객체 모델]]. 정의 견줌: 정의가 「…상호작용하는 API다」라 적어 상위어가 API다.
- 상위 없음: 정의의 상위어가 「함수, 프로토콜, 매개변수, 객체의 집합」이라 인터페이스의 이름이나 별명이 아니고, SEVOCAB의 예시는 정의가 아니다.
- 하위(사례): [[추정기 API(scikit-learn)]]. 정의 견줌: 정의가 「…scikit-learn의 API다」로 끝나고, scikit-learn이 정한 API 하나를 가리키므로 API 부류의 사례다.
- 하위(사례): [[서블릿 API]]. 정의 견줌: 정의가 「…서버 쪽 API다」로 끝나고, Jakarta Servlet 명세가 정한 API 하나라 API 부류의 사례다.
- 관련: [[Java 플랫폼]]. 자료: 튜토리얼이 Java API를 Java 플랫폼의 두 구성 요소 가운데 하나로 적는다.

## 키워드 출처
- vault#36 교안 키워드 `api`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
