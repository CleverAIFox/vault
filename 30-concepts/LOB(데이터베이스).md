---
type: concept
created: 2026-12-28
area: ["design"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["LOB", "large object", "대형 객체", "BLOB", "binary large object", "BINARY LARGE OBJECT", "CLOB", "character large object", "Binary Large Object (BLOB)", "Character Large Object (CLOB)"]
en_label: "large object (LOB)"
definition: "크기가 큰 데이터를 저장하도록 설계한 SQL 자료형들로, BLOB, CLOB, NCLOB, BFILE이 여기에 든다."
scope_note: "Oracle Database의 용어 정의다. PostgreSQL 문서는 SQL 표준이 BLOB 또는 BINARY LARGE OBJECT라는 이진 문자열 형을 정의하며 PostgreSQL의 bytea와 입력 형식이 다르다고 적는다(8.4절)."
broader_generic: ["[[자료형]]"]
derives_from: ["[[Oracle Database 개념 안내서 용어집(Oracle)]]", "[[Oracle Database 대형 객체 개발 안내서 용어집(Oracle)]]"]
---
# LOB(데이터베이스)

> 한 줄 요약: 큰 데이터를 담도록 만든 SQL 자료형(BLOB, CLOB 등).

## 정의
- 크기가 큰 데이터를 저장하도록 설계한 SQL 자료형들로, BLOB, CLOB, NCLOB, BFILE이 여기에 든다. [[Oracle Database 개념 안내서 용어집(Oracle)]]의 「Glossary: LOB」 항목을 우리말로 옮겼다(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#GUID-A85748CE-C4D4-43ED-BD49-29AFC4AD3A02).

## 헷갈리는 것·비교
- Oracle Database의 용어 정의다. PostgreSQL 문서는 SQL 표준이 BLOB 또는 BINARY LARGE OBJECT라는 이진 문자열 형을 정의하며 PostgreSQL의 bytea와 입력 형식이 다르다고 적는다(8.4절).
- PostgreSQL의 「large object」 기능(pg_largeobject)은 Oracle LOB 자료형과 다른 저장 방식이다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| BLOB | Binary Large Object (BLOB) | 내용이 이진 데이터로 이루어진 대형 객체 자료형으로, 보통 비정형 데이터를 담는 데 쓴다. 데이터베이스 안에 있으므로 영속 LOB에 든다. | [[Oracle Database 대형 객체 개발 안내서 용어집(Oracle)]] https://docs.oracle.com/en/database/oracle/oracle-database/19/adlob/glossary.html#GUID-06EB9C5A-C864-49F5-9098-03ED7FA0AA3A |  |
| CLOB | Character Large Object (CLOB) | 내용이 데이터베이스 문자 집합의 문자 데이터로 이루어진 LOB 자료형이다. Oracle Text 검색 엔진으로 색인하고 검색할 수 있다. | [[Oracle Database 대형 객체 개발 안내서 용어집(Oracle)]] https://docs.oracle.com/en/database/oracle/oracle-database/19/adlob/glossary.html |  |

## 관계
- 상위(종류): [[자료형]]. 정의 견줌: 정의가 LOB를 「SQL 자료형들」이라 적어 상위어가 자료형이다.
