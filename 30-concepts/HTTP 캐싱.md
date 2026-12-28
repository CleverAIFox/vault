---
type: concept
created: 2026-12-28
area: ["construction", "operations"]
subject: ["ccs/networks", "ccs/information-systems"]
tags: []
alt_labels: ["HTTP caching"]
en_label: "HTTP caching"
definition: "응답 메시지를 저장해 두는 지역 저장소(캐시)가 이전 응답 메시지를 다시 써서 현재 요청을 채움으로써 성능을 크게 높이려는 HTTP의 동작이다."
scope_note: "캐시는 응답 시간과 네트워크 대역 사용을 줄이려고 캐시할 수 있는 응답을 저장한다. 여러 사용자가 함께 쓰는 공유 캐시와 한 사용자 전용의 사설 캐시가 있다. 저장된 응답이 검증 없이 재사용될 수 있으면 신선(fresh)하다고 한다."
broader_partitive: ["[[HTTP]]"]
related: ["[[ETag]]"]
derives_from: ["[[HTTP 캐싱(RFC 9111)]]"]
---
# HTTP 캐싱

> 한 줄 요약: 받았던 HTTP 응답을 저장해 두었다가 같은 요청에 다시 쓰는 일이다.

## 정의
- 응답 메시지를 저장해 두는 지역 저장소(캐시)가 이전 응답 메시지를 다시 써서 현재 요청을 채움으로써 성능을 크게 높이려는 HTTP의 동작이다. [[HTTP 캐싱(RFC 9111)]]의 「1. Introduction」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc9111.html#section-1).

## 헷갈리는 것·비교
- 캐시는 응답 시간과 네트워크 대역 사용을 줄이려고 캐시할 수 있는 응답을 저장한다. 여러 사용자가 함께 쓰는 공유 캐시와 한 사용자 전용의 사설 캐시가 있다. 저장된 응답이 검증 없이 재사용될 수 있으면 신선(fresh)하다고 한다.
- 'HTTP 캐시'는 저장소와 그것을 다루는 하위 시스템이고, 'HTTP 캐싱'은 그것으로 응답을 재사용하는 일이다. 같은 RFC는 둘을 함께 쓴다.

## 관계
- 상위(부분): [[HTTP]]. 자료: 초록이 이 문서가 HTTP의 캐시와 캐시 동작을 제어하는 헤더 필드를 정의한다고 적는다.
- 관련: [[ETag]]. 정의 견줌: 캐시된 응답이 신선하지 않으면 원 서버에 검증(validation)하며, ETag는 그 검증에 쓰는 엔티티 태그다.

## 키워드 출처
- vault#36 교안 키워드 `http-caching`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
