---
type: source
created: 2026-12-28
area: ["design"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html
creator: ["Oracle"]
claim: "Oracle Database Concepts 21c 용어집은 자연 키, 대리 키, LOB 같은 데이터베이스 용어의 뜻을 정한다."
checked: 2026-12-28
---
# Oracle Database 개념 안내서 용어집(Oracle)

> 한 줄 요약: Oracle Database Concepts 21c 용어집은 자연 키, 대리 키, LOB 같은 데이터베이스 용어의 뜻을 정한다.

## 출처
- Oracle, Oracle Database Database Concepts 21c, Glossary
- 읽은 곳: https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 자연 키는 테이블에 이미 있는 속성으로 만든 뜻 있는 식별자다.
2. 대리 키는 테이블 안에서 고유함을 보장하는, 시스템이 만드는 증가 식별자이고 보통 시퀀스가 만든다.
3. LOB에는 SQL 자료형 BLOB, CLOB, NCLOB, BFILE이 들며 큰 데이터를 저장하도록 설계되었다.
4. Glossary: LOB(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#GUID-A85748CE-C4D4-43ED-BD49-29AFC4AD3A02): 크기가 큰 데이터를 저장하도록 설계한 SQL 자료형들로, BLOB, CLOB, NCLOB, BFILE이 여기에 든다.
5. 자연 키(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#GUID-C697AA5E-12D3-40DC-A5D2-BC7DFDF3E945): 테이블에 이미 있는 속성으로 만든 뜻 있는 식별자다. 예를 들어 조회 테이블의 우편번호가 자연 키일 수 있다.
6. 대리 키(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#GUID-615CBF3E-BEBE-40A1-AE81-5B2F3275ABF3): 테이블 안에서 고유함을 보장하는, 시스템이 만드는 증가 식별자다. 보통 시퀀스가 대리 키를 만든다.
7. relational database(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#GUID-C76D1B18-B273-4163-A12A-F88AC06E8057): 관계형 모델을 따르며 데이터를 단순한 관계들의 집합에 저장하는 데이터베이스다.
8. Glossary, DDL(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html): CREATE TABLE이나 ALTER INDEX처럼 데이터 구조를 정의하거나 바꾸는 문을 포함하는 언어다.
9. optimizer(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#GUID-54114749-0A81-41D7-8E16-7B76D93CEE2B): SQL 문이 참조하는 객체와 문에 지정된 조건에 관련된 요인을 고려해, 그 SQL 문을 실행하는 가장 효율적인 방법을 정하는 데이터베이스 내장 소프트웨어다.
10. SQL(https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/glossary.html#CNCPT-GUID-30430C74-B2C1-43A0-B7FF-64111B786BC5): 관계형 데이터베이스에 접근하는 비절차적 언어다. 사용자는 SQL로 무엇을 하고 싶은지를 기술하고, SQL 언어 컴파일러가 데이터베이스를 탐색해 그 작업을 수행하는 절차를 자동으로 만든다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#224).
- [[LOB(데이터베이스)]], [[키(데이터베이스)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[관계형 데이터베이스]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[데이터 정의어]], [[옵티마이저(Oracle Database)]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[SQL]]
