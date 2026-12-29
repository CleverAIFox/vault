---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/information-systems"]
tags: []
alt_labels: ["로우 매퍼", "행 매퍼"]
en_label: "RowMapper"
definition: "JdbcTemplate이 ResultSet의 행을 한 행씩 결과 객체로 대응시키는 데 쓰는 Spring 인터페이스다. 구현은 대응 작업만 하고 SQLException 처리는 부르는 JdbcTemplate이 맡는다."
scope_note: "주로 JdbcTemplate의 질의 메서드나 저장 프로시저의 출력 매개변수에 쓴다. 보통 상태가 없어 재사용할 수 있다."
broader_instantial: ["[[인터페이스(Java)]]"]
related: ["[[행(데이터베이스)]]"]
derives_from: ["[[Spring Framework API 문서(Spring)]]"]
---
# RowMapper

> 한 줄 요약: 질의 결과의 각 행을 객체 하나로 바꾸는 Spring JDBC 인터페이스다.

## 정의
- JdbcTemplate이 ResultSet의 행을 한 행씩 결과 객체로 대응시키는 데 쓰는 Spring 인터페이스다. 구현은 대응 작업만 하고 SQLException 처리는 부르는 JdbcTemplate이 맡는다. [[Spring Framework API 문서(Spring)]]의 「Interface RowMapper<T>」 항목을 우리말로 옮겼다(https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/jdbc/core/RowMapper.html).

## 헷갈리는 것·비교
- 주로 JdbcTemplate의 질의 메서드나 저장 프로시저의 출력 매개변수에 쓴다. 보통 상태가 없어 재사용할 수 있다.

## 관계
- 관련: [[행(데이터베이스)]]. 자료: 정의가 ResultSet의 행(rows)을 한 행씩 대응시킨다고 적는다.
- 상위(사례): [[인터페이스(Java)]]. 정의 견줌: 정의가 「…Spring 인터페이스다」라 하고, RowMapper는 Java 인터페이스(javadoc 「Interface RowMapper<T>」) 하나라 인터페이스(Java) 부류의 사례다. 시스템 요소가 만나는 지점인 「인터페이스」가 아니다.

## 키워드 출처
- vault#36 교안 키워드 `row-mapper`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
