---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["NULL", "널 값", "null value"]
en_label: "null"
definition: "관계형 데이터베이스 이론의 중심 원리인 비존재의 개념으로, 확정된 값이 없음을 나타낸다."
scope_note: "PostgreSQL 용어집의 Unique constraint 항목은 널 값끼리는 같다고 보지 않으므로 널이 든 행이 여럿 있어도 고유 제약을 어기지 않는다고 적는다."
no_broader: "정의의 상위어 「비존재의 개념」에 해당하는 개념 노트가 없고, PostgreSQL 용어집도 다른 상위어를 말하지 않는다."
related: ["[[기본 키]]"]
derives_from: ["[[PostgreSQL 용어집(PostgreSQL)]]"]
---
# 널(SQL)

> 한 줄 요약: 값이 정해져 있지 않음을 나타내는 SQL의 표시.

## 정의
- 관계형 데이터베이스 이론의 중심 원리인 비존재의 개념으로, 확정된 값이 없음을 나타낸다. [[PostgreSQL 용어집(PostgreSQL)]]의 「Null」 항목을 우리말로 옮겼다(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-NULL).

## 헷갈리는 것·비교
- PostgreSQL 용어집의 Unique constraint 항목은 널 값끼리는 같다고 보지 않으므로 널이 든 행이 여럿 있어도 고유 제약을 어기지 않는다고 적는다.
- JSON의 null은 값의 한 종류이고, SQL의 널은 값이 없음을 나타낸다.

## 관계
- 관련: [[기본 키]]. 정의 견줌: 기본 키 노트 정의가 기본 키의 모든 속성이 널이 아님을 보장한다고 적는다.
- 상위 없음: 정의의 상위어 「비존재의 개념」에 해당하는 개념 노트가 없고, PostgreSQL 용어집도 다른 상위어를 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `sql-null`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
