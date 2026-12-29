---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["JavaScript Object Notation"]
en_label: JavaScript Object Notation
definition: 가볍고 텍스트 기반이며 언어에 매이지 않는 데이터 교환 형식. 값은 객체, 배열, 수, 문자열, 또는 false, null, true 가운데 하나다.
broader_generic: ["[[데이터 형식]]"]
related: ["[[YAML]]", "[[package.json]]"]
derives_from: ["[[JSON 데이터 교환 형식(RFC 8259)]]"]
---
# JSON

> 한 줄 요약: 사람도 읽을 수 있는 가벼운 데이터 교환 형식이다.

## 정의
- 가볍고 텍스트 기반이며 언어에 매이지 않는 데이터 교환 형식. 값은 객체, 배열, 수, 문자열, 또는 false, null, true 가운데 하나다. [[JSON 데이터 교환 형식(RFC 8259)]]의 「Abstract, 3 Values」 항목을 우리말로 옮겼다.

## 관계
- 이것을 먼저 알아야 하는 것: [[JSON 웹 토큰]]. 자료: 정의가 클레임 집합을 JSON 객체로 나타낸다고 적는다.
- 관련: [[YAML]]. 정의 견줌: 둘 다 사람이 읽을 수 있는 데이터 직렬화·교환 형식이다
- 이것을 먼저 알아야 하는 것: [[구조화된 출력(OpenAI API)]]. 정의 견줌: 정의가 출력을 JSON 스키마에 맞춘다고 하므로 JSON을 먼저 알아야 한다.
- 관련: [[package.json]]. 자료: npm의 package.json 문서가 이 파일은 JavaScript 객체 리터럴이 아니라 실제 JSON이어야 한다고 적는다(https://docs.npmjs.com/cli/v11/configuring-npm/package-json).
- 상위(종류): [[데이터 형식]]. 정의 견줌: 정의가 「데이터 교환 형식」이라 적어 상위어가 데이터 형식이다.

## 키워드 출처
- vault#36 교안 키워드 `json`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
