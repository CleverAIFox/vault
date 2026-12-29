---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/information-systems"]
tags: []
alt_labels: ["DataSource", "데이터 소스"]
en_label: "DataSource"
definition: "JDBC 명세에 속한 일반화된 연결 팩토리로, 컨테이너나 프레임워크가 연결 풀링과 트랜잭션 관리 문제를 응용 코드에서 감추게 한다."
scope_note: "Spring은 DataSource를 거쳐 데이터베이스 연결을 얻는다. 개발자는 연결 방법의 세부를 몰라도 되며, 그것은 데이터 소스를 설정하는 관리자의 책임이라고 같은 쪽은 적는다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「연결 팩토리」 노트가 없다."
related: ["[[데이터베이스]]"]
derives_from: ["[[Spring Framework 참조 문서(Spring)]]"]
---
# 데이터 소스(JDBC)

> 한 줄 요약: 데이터베이스 연결을 내주는 JDBC의 연결 공급원이다.

## 정의
- JDBC 명세에 속한 일반화된 연결 팩토리로, 컨테이너나 프레임워크가 연결 풀링과 트랜잭션 관리 문제를 응용 코드에서 감추게 한다. [[Spring Framework 참조 문서(Spring)]]의 「Using DataSource」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/reference/data-access/jdbc/connections.html#jdbc-datasource).

## 헷갈리는 것·비교
- Spring은 DataSource를 거쳐 데이터베이스 연결을 얻는다. 개발자는 연결 방법의 세부를 몰라도 되며, 그것은 데이터 소스를 설정하는 관리자의 책임이라고 같은 쪽은 적는다.

## 관계
- 관련: [[데이터베이스]]. 자료: 같은 쪽이 'Spring obtains a connection to the database through a DataSource'라고 적는다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「연결 팩토리」 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `data-source`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
