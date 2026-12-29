---
type: concept
created: 2026-12-28
area: ["architecture"]
subject: ["ccs/software-and-its-engineering", "ccs/networks"]
tags: []
alt_labels: ["Representational State Transfer", "표현 상태 전이"]
en_label: "Representational State Transfer"
definition: "분산 하이퍼미디어 시스템을 위한 아키텍처 스타일로, 여러 네트워크 기반 아키텍처 스타일에서 이끌어 내고 균일한 연결자 인터페이스를 정의하는 제약을 더한 혼합 스타일이다."
scope_note: "Fielding은 REST를 클라이언트-서버, 무상태, 캐시, 균일한 인터페이스 등의 제약을 차례로 더해 이끌어 낸다(5.1절). 5장 요약은 REST가 전체로 적용될 때 구성 요소 상호작용의 확장성, 인터페이스의 일반성, 구성 요소의 독립 배포, 중개 구성 요소를 강조하는 아키텍처 제약 집합을 제공한다고 적는다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「아키텍처 스타일」 노트가 없다. 소프트웨어 아키텍처는 시스템의 구조들의 집합이라 스타일의 상위가 아니다."
related: ["[[HTTP]]"]
derives_from: ["[[REST 아키텍처 스타일(Fielding)]]"]
---
# REST

> 한 줄 요약: 웹처럼 분산된 하이퍼미디어 시스템을 위한, 제약들의 묶음으로 정의한 아키텍처 스타일이다.

## 정의
- 분산 하이퍼미디어 시스템을 위한 아키텍처 스타일로, 여러 네트워크 기반 아키텍처 스타일에서 이끌어 내고 균일한 연결자 인터페이스를 정의하는 제약을 더한 혼합 스타일이다. [[REST 아키텍처 스타일(Fielding)]]의 「Chapter 5: Representational State Transfer (REST)」 항목을 우리말로 옮겼다(https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm).

## 헷갈리는 것·비교
- Fielding은 REST를 클라이언트-서버, 무상태, 캐시, 균일한 인터페이스 등의 제약을 차례로 더해 이끌어 낸다(5.1절). 5장 요약은 REST가 전체로 적용될 때 구성 요소 상호작용의 확장성, 인터페이스의 일반성, 구성 요소의 독립 배포, 중개 구성 요소를 강조하는 아키텍처 제약 집합을 제공한다고 적는다.
- REST는 아키텍처 스타일이고 HTTP는 프로토콜이다.

## 관계
- 관련: [[HTTP]]. 정의 견줌: 둘 다 분산 하이퍼미디어(하이퍼텍스트) 정보 시스템을 대상으로 하며, REST는 웹 아키텍처의 바탕이 되는 제약을 서술한다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「아키텍처 스타일」 노트가 없다. 소프트웨어 아키텍처는 시스템의 구조들의 집합이라 스타일의 상위가 아니다.

## 키워드 출처
- vault#36 교안 키워드 `rest`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
