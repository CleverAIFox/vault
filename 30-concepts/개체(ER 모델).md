---
type: concept
created: 2026-12-28
area: ["design"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["엔터티", "entity"]
en_label: "entity"
definition: "뚜렷이 구별해 식별할 수 있는 「것」이다. 특정한 사람, 회사, 사건이 그 예다."
scope_note: "Chen은 개체를 개체 집합(EMPLOYEE, PROJECT 등)으로 분류하고, 각 개체 집합에 개체가 속하는지 시험하는 술어가 있다고 적는다(11쪽). 다른 개체와의 관계로만 식별되는 개체는 약한 개체 관계(weak entity relation)로 짠다(17·20쪽)."
no_broader: "정의가 개체를 실재하는 「것」(사람, 회사, 사건)이라 적어 데이터 모델의 부분이 아니다. SEVOCAB 주석은 데이터 모델이 개체를 「식별한다」고만 적는다."
related: ["[[데이터 모델]]", "[[테이블]]"]
derives_from: ["[[개체-관계 모델(Chen)]]"]
---
# 개체(ER 모델)

> 한 줄 요약: 따로 구별해 식별할 수 있는 것(사람, 회사, 사건 등).

## 정의
- 뚜렷이 구별해 식별할 수 있는 「것」이다. 특정한 사람, 회사, 사건이 그 예다. [[개체-관계 모델(Chen)]]의 「2.2 Information Concerning Entities and Relationships (Level 1)」 항목을 우리말로 옮겼다(https://www.comp.nus.edu.sg/~lingtw/papers/tods76.chen.pdf).

## 헷갈리는 것·비교
- Chen은 개체를 개체 집합(EMPLOYEE, PROJECT 등)으로 분류하고, 각 개체 집합에 개체가 속하는지 시험하는 술어가 있다고 적는다(11쪽). 다른 개체와의 관계로만 식별되는 개체는 약한 개체 관계(weak entity relation)로 짠다(17·20쪽).
- 같은 것을 개체로 볼지 관계로 볼지는 사람마다 다를 수 있다고 Chen이 적는다(10쪽 각주 1).

## 관계
- 관련: [[데이터 모델]]. 자료: SEVOCAB 「data model」 주석은 데이터 모델이 개체, 도메인(속성), 관계를 식별한다고 적는다.
- 관련: [[테이블]]. 자료: Oracle Data Warehousing Guide 용어집은 관계형 데이터베이스에서 개체가 보통 테이블에 대응한다고 적는다.
- 이것을 먼저 알아야 하는 것: [[관계(ER 모델)]]. 자료: Chen은 관계를 개체들 사이의 연관으로 정의하므로 개체를 먼저 알아야 한다.
- 상위 없음: 정의가 개체를 실재하는 「것」(사람, 회사, 사건)이라 적어 데이터 모델의 부분이 아니다. SEVOCAB 주석은 데이터 모델이 개체를 「식별한다」고만 적는다.

## 키워드 출처
- vault#36 교안 키워드 `data-entity`. 이 노트와 같은 개념이라 별명으로 더했다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
