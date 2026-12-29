---
type: concept
created: 2026-12-28
area: ["computing", "operations"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["데이터베이스 서버", "database server"]
en_label: "instance"
definition: "공통 공유 메모리 영역으로 통신하는 백엔드 프로세스와 보조 프로세스의 묶음이다. postmaster 프로세스 하나가 인스턴스를 관리하고, 인스턴스 하나는 데이터베이스 클러스터 하나와 그 안의 모든 데이터베이스를 관리한다."
scope_note: "PostgreSQL 용어집은 'Database server'를 'See Instance'로 이 항목에 넘긴다. 용어집은 인스턴스가 파일과 공유 메모리 읽기·쓰기, ACID 성질 보장, 클라이언트 연결, 권한 검사, 충돌 복구, 복제를 맡는다고 적는다."
no_broader: "정의의 상위어 「프로세스의 묶음」은 운영 체제 프로세스라는 뜻으로, ISO/IEC/IEEE 12207의 프로세스와 달라 잇지 않는다."
related: ["[[롤(데이터베이스)]]", "[[세션(데이터베이스)]]", "[[데이터베이스]]", "[[ACID 성질]]"]
derives_from: ["[[PostgreSQL 용어집(PostgreSQL)]]"]
---
# 인스턴스(PostgreSQL)

> 한 줄 요약: 데이터베이스를 관리하며 돌아가는 PostgreSQL 프로세스 묶음.

## 정의
- 공통 공유 메모리 영역으로 통신하는 백엔드 프로세스와 보조 프로세스의 묶음이다. postmaster 프로세스 하나가 인스턴스를 관리하고, 인스턴스 하나는 데이터베이스 클러스터 하나와 그 안의 모든 데이터베이스를 관리한다. [[PostgreSQL 용어집(PostgreSQL)]]의 「Instance (Database server: See Instance)」 항목을 우리말로 옮겼다(https://www.postgresql.org/docs/current/glossary.html#GLOSSARY-INSTANCE).

## 헷갈리는 것·비교
- PostgreSQL 용어집은 'Database server'를 'See Instance'로 이 항목에 넘긴다. 용어집은 인스턴스가 파일과 공유 메모리 읽기·쓰기, ACID 성질 보장, 클라이언트 연결, 권한 검사, 충돌 복구, 복제를 맡는다고 적는다.
- 용어집의 Server 항목은 인스턴스가 돌아가는 컴퓨터(실제 하드웨어, 컨테이너, 가상 머신)를 뜻한다. 한 서버에서 여러 인스턴스가 돌 수 있다.

## 관계
- 관련: [[ACID 성질]]. 자료: 용어집 Instance 항목 둘째 문단이 인스턴스가 ACID 성질을 보장한다고 적는다.
- 관련: [[데이터베이스]]. 자료: 인용문이 인스턴스 하나가 데이터베이스 클러스터 하나와 그 안의 모든 데이터베이스를 관리한다고 적는다.
- 관련: [[롤(데이터베이스)]]. 자료: 인용문이 롤을 인스턴스에 대한 접근 권한의 모음이라고 적는다.
- 관련: [[세션(데이터베이스)]]. 자료: 용어집 Client 항목은 클라이언트가 인스턴스에 연결해 세션을 맺는다고 적는다.
- 상위 없음: 정의의 상위어 「프로세스의 묶음」은 운영 체제 프로세스라는 뜻으로, ISO/IEC/IEEE 12207의 프로세스와 달라 잇지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `database-server`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
