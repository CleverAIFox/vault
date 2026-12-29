---
type: concept
created: 2026-12-28
area: ["design"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["relationship"]
en_label: "relationship"
definition: "개체들 사이의 연관이다. 예를 들어 「아버지-아들」은 두 「사람」 개체 사이의 관계다."
scope_note: "관계 집합은 개체 집합들에서 하나씩 가져온 n개 개체 사이의 수학적 관계(relation)이고, 그 개체 튜플 하나하나가 관계다(Chen 11–12쪽). 관계도 속성을 가질 수 있다(12쪽)."
no_broader: "정의의 상위어 「연관」에 해당하는 개념 노트가 없다. 개체 사이의 실재 연관이라 데이터 모델의 부분으로 볼 근거도 없다(SEVOCAB 주석은 식별한다고만 적음)."
prerequisites: ["[[개체(ER 모델)]]"]
derives_from: ["[[개체-관계 모델(Chen)]]"]
---
# 관계(ER 모델)

> 한 줄 요약: 개체와 개체 사이의 연관.

## 정의
- 개체들 사이의 연관이다. 예를 들어 「아버지-아들」은 두 「사람」 개체 사이의 관계다. [[개체-관계 모델(Chen)]]의 「2.2 Information Concerning Entities and Relationships (Level 1)」 항목을 우리말로 옮겼다(https://www.comp.nus.edu.sg/~lingtw/papers/tods76.chen.pdf).

## 헷갈리는 것·비교
- 관계 집합은 개체 집합들에서 하나씩 가져온 n개 개체 사이의 수학적 관계(relation)이고, 그 개체 튜플 하나하나가 관계다(Chen 11–12쪽). 관계도 속성을 가질 수 있다(12쪽).
- 관계형 모델의 관계(relation, 테이블)와 다르다. Chen의 관계는 개체 사이의 연관이다.

## 관계
- 먼저 알 것: [[개체(ER 모델)]]. 자료: Chen은 관계를 개체들 사이의 연관으로 정의하므로 개체를 먼저 알아야 한다.
- 이것을 먼저 알아야 하는 것: [[카디널리티(ER 모델)]]. 자료: SEVOCAB 정의가 카디널리티를 관계를 통해 이어지는 개체 인스턴스 수의 제약으로 정의한다.
- 상위 없음: 정의의 상위어 「연관」에 해당하는 개념 노트가 없다. 개체 사이의 실재 연관이라 데이터 모델의 부분으로 볼 근거도 없다(SEVOCAB 주석은 식별한다고만 적음).
