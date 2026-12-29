---
type: concept
created: 2026-12-29
area: ["construction", "design"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Structured Query Language", "구조화 질의어"]
en_label: "SQL"
definition: "관계형 데이터베이스에 접근하는 비절차적 언어다. 사용자는 SQL로 무엇을 하고 싶은지를 기술하고, SQL 언어 컴파일러가 데이터베이스를 탐색해 그 작업을 수행하는 절차를 자동으로 만든다."
scope_note: "표준 SQL 언어 일반. 같은 항목은 Oracle SQL이 ANSI/ISO 표준 SQL에 여러 확장을 더한다고 따로 적으므로, 제품 확장(Oracle SQL, PL/SQL)은 이 노트에 넣지 않는다."
broader_generic: ["[[언어]]"]
related: ["[[관계형 데이터베이스]]"]
derives_from: ["[[Oracle Database 개념 안내서 용어집(Oracle)]]"]
---
# SQL

> 한 줄 요약: 무엇을 원하는지만 적으면 컴파일러가 절차를 만들어 주는, 관계형 데이터베이스 접근 언어다.

## 정의
- 관계형 데이터베이스에 접근하는 비절차적 언어다. 사용자는 SQL로 무엇을 하고 싶은지를 기술하고, SQL 언어 컴파일러가 데이터베이스를 탐색해 그 작업을 수행하는 절차를 자동으로 만든다. [[Oracle Database 개념 안내서 용어집(Oracle)]]의 「SQL」 항목을 우리말로 옮겼다(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#CNCPT-GUID-30430C74-B2C1-43A0-B7FF-64111B786BC5).

## 헷갈리는 것·비교
- 표준 SQL 언어 일반. 같은 항목은 Oracle SQL이 ANSI/ISO 표준 SQL에 여러 확장을 더한다고 따로 적으므로, 제품 확장(Oracle SQL, PL/SQL)은 이 노트에 넣지 않는다.
- PL/SQL은 SQL의 절차적 확장으로 별개 언어다. SELECT 문 같은 개별 SQL 명령은 SQL로 쓴 명령이지 SQL 자체가 아니다.

## 관계
- 상위(종류): [[언어]]. 정의 견줌: 정의가 「…비절차적 언어다」로 끝나 상위어가 언어다(Oracle 용어집 「A nonprocedural language」).
- 관련: [[관계형 데이터베이스]]. 자료: 같은 항목이 SQL을 「a nonprocedural language to access a relational database」라고 적는다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `sql`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
