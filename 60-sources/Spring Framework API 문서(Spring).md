---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.spring.io/spring-framework/docs/current/javadoc-api/
creator: ["Spring Framework 프로젝트"]
claim: "Spring Framework의 클래스와 인터페이스(RowMapper, ResponseEntity 등)의 계약을 Javadoc으로 적는다."
checked: 2026-12-28
---
# Spring Framework API 문서(Spring)

> 한 줄 요약: Spring Framework의 클래스와 인터페이스(RowMapper, ResponseEntity 등)의 계약을 Javadoc으로 적는다.

## 출처
- Spring Framework 7.1.0 API (current)
- 읽은 곳: org/springframework/jdbc/core/RowMapper.html, org/springframework/http/ResponseEntity.html (2026-12-28)

## 핵심
1. Class ResponseEntity<T>(https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/http/ResponseEntity.html): HttpEntity에 HTTP 상태 코드를 더한 Spring 클래스로, RestTemplate과 @Controller 메서드에서 쓴다.
2. Interface RowMapper<T>(https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/jdbc/core/RowMapper.html): JdbcTemplate이 ResultSet의 행을 한 행씩 결과 객체로 대응시키는 데 쓰는 Spring 인터페이스다. 구현은 대응 작업만 하고 SQLException 처리는 부르는 JdbcTemplate이 맡는다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[ResponseEntity]], [[RowMapper]]
