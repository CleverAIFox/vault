---
type: concept
created: 2026-12-28
area: ["design"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["cardinality", "대응 수", "일대다 관계", "one-to-many relationship", "다대다 관계", "many-to-many relationship"]
en_label: "cardinality"
definition: "대상 개체와 관계를 통해 이어지는 개체 인스턴스의 수에 대한 제약이다."
scope_note: "Chen은 ER 다이어그램이 1:n, m:n, 1:1 대응을 구별할 수 있다고 적는다(20쪽). 일대일 관계는 표준 정의를 찾지 못해 행으로 넣지 않았다."
no_broader: "정의의 상위어 「제약」은 ER 관계의 개체 수 제약으로, 테이블 안 데이터 값의 제한인 제약 조건(데이터베이스)과 뜻이 달라 잇지 않는다."
prerequisites: ["[[관계(ER 모델)]]"]
derives_from: ["[[SEVOCAB(ISO·IEC·IEEE 24765)]]"]
---
# 카디널리티(ER 모델)

> 한 줄 요약: 한 개체에 관계로 이어질 수 있는 상대 개체의 수에 거는 제약.

## 정의
- 대상 개체와 관계를 통해 이어지는 개체 인스턴스의 수에 대한 제약이다. [[SEVOCAB(ISO·IEC·IEEE 24765)]]의 「cardinality (1), ISO/IEC 15474-1:2002, 4.2」 항목을 우리말로 옮겼다(https://pascal.computer.org/sev_display/search.action (term=cardinality)).

## 헷갈리는 것·비교
- Chen은 ER 다이어그램이 1:n, m:n, 1:1 대응을 구별할 수 있다고 적는다(20쪽). 일대일 관계는 표준 정의를 찾지 못해 행으로 넣지 않았다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| 일대다 관계 | one-to-many relationship | 자식 클래스라 부르는 한 클래스의 각 인스턴스가, 부모 클래스라 부르는 두 번째 클래스의 인스턴스 많아야 하나와만 이어지도록 제약된, 두 상태 클래스 사이의 관계다. | [[SEVOCAB(ISO·IEC·IEEE 24765)]] https://pascal.computer.org/sev_display/search.action (term=one-to-many; ISO/IEC/IEEE 31320-2:2012, 3.1.131) |  |
| 다대다 관계 | many-to-many relationship | 한 클래스의 각 인스턴스가 두 번째 클래스의 인스턴스 몇 개(없을 수도 있음)와도 이어질 수 있고, 두 번째 클래스의 각 인스턴스도 첫 클래스의 인스턴스 몇 개(없을 수도 있음)와도 이어질 수 있는, 두 상태 클래스(서로 같을 수도 있음) 사이의 관계다. | [[SEVOCAB(ISO·IEC·IEEE 24765)]] https://pascal.computer.org/sev_display/search.action (term=many-to-many; ISO/IEC/IEEE 31320-2:2012, 3.1.106) |  |

## 관계
- 먼저 알 것: [[관계(ER 모델)]]. 자료: SEVOCAB 정의가 카디널리티를 관계를 통해 이어지는 개체 인스턴스 수의 제약으로 정의한다.
- 이것을 먼저 알아야 하는 것: [[연결 테이블]]. 자료: Teorey 등의 변환 규칙은 관계가 다대다인지에 따라 관계 릴레이션을 만든다.
- 상위 없음: 정의의 상위어 「제약」은 ER 관계의 개체 수 제약으로, 테이블 안 데이터 값의 제한인 제약 조건(데이터베이스)과 뜻이 달라 잇지 않는다.
