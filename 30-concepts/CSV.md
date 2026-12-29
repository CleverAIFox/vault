---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["comma-separated values", "쉼표로 구분된 값", "text/csv"]
en_label: "comma-separated values"
definition: "여러 스프레드시트 프로그램 사이에서 데이터를 주고받고 변환하는 데 쓰여 온 형식으로, 레코드마다 줄바꿈(CRLF)으로 구분된 한 줄에 놓이고 머리 줄과 레코드 안의 필드는 쉼표로 구분된다."
scope_note: "RFC 4180은 대부분의 구현이 따르는 형식을 문서화하고 미디어 타입 text/csv를 등록한다. 인터넷 표준을 정하는 문서는 아니다(Status of This Memo)."
broader_generic: ["[[데이터 형식]]"]
related: ["[[미디어 타입]]"]
derives_from: ["[[CSV 공통 형식과 MIME 타입(RFC 4180)]]"]
---
# CSV

> 한 줄 요약: 레코드를 줄로, 필드를 쉼표로 나누는 데이터 교환 형식이다.

## 정의
- 여러 스프레드시트 프로그램 사이에서 데이터를 주고받고 변환하는 데 쓰여 온 형식으로, 레코드마다 줄바꿈(CRLF)으로 구분된 한 줄에 놓이고 머리 줄과 레코드 안의 필드는 쉼표로 구분된다. [[CSV 공통 형식과 MIME 타입(RFC 4180)]]의 「1. Introduction; 2. Definition of the CSV Format」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc4180#section-2).

## 헷갈리는 것·비교
- RFC 4180은 대부분의 구현이 따르는 형식을 문서화하고 미디어 타입 text/csv를 등록한다. 인터넷 표준을 정하는 문서는 아니다(Status of This Memo).

## 관계
- 관련: [[미디어 타입]]. 자료: RFC 4180 초록이 'registers the associated MIME type "text/csv"'라고 적어, CSV에 미디어 타입 text/csv가 등록되어 있다.
- 상위(종류): [[데이터 형식]]. 정의 견줌: 정의가 데이터를 주고받고 변환하는 데 쓰는 「형식」이라 적어 상위어가 데이터 형식이다.

## 키워드 출처
- vault#36 교안 키워드 `csv`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
