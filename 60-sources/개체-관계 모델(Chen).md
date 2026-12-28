---
type: source
created: 2026-12-28
area: ["design"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: peer-reviewed
url: https://doi.org/10.1145/320434.320440
creator: ["Peter Pin-Shan Chen"]
claim: "현실 세계를 개체와 관계로 보는 개체-관계 모델과 ER 다이어그램을 제안하고, 네트워크·관계형·개체 집합 모델을 그로부터 이끌어 낼 수 있음을 보인다."
checked: 2026-12-28
---
# 개체-관계 모델(Chen)

> 한 줄 요약: 현실 세계를 개체와 관계로 보는 개체-관계 모델과 ER 다이어그램을 제안하고, 네트워크·관계형·개체 집합 모델을 그로부터 이끌어 낼 수 있음을 보인다.

## 출처
- Peter Pin-Shan Chen, The Entity-Relationship Model—Toward a Unified View of Data, ACM Transactions on Database Systems 1(1), 9–36, 1976, doi:10.1145/320434.320440
- 읽은 곳: https://www.comp.nus.edu.sg/~lingtw/papers/tods76.chen.pdf (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 데이터를 네 단계의 논리적 관점(개체·관계 정보, 정보 구조, 접근 경로 독립 구조, 접근 경로 의존 구조)으로 나눈다(10쪽).
2. 개체는 뚜렷이 식별할 수 있는 「것」이고, 관계는 개체들 사이의 연관이다(10쪽).
3. 관계 집합은 개체 집합들 사이의 수학적 관계이며, 역할은 개체가 관계에서 하는 기능이다(11–12쪽).
4. 식별용 일대일 대응이 없거나 단순한 식별을 원하면 인위적 속성을 정의할 수 있다(14쪽).
5. ER 다이어그램은 1:n, m:n, 1:1 대응과 존재 종속을 나타낼 수 있다(20쪽).
6. 2.2 Information Concerning Entities and Relationships (Level 1)(https://www.comp.nus.edu.sg/~lingtw/papers/tods76.chen.pdf): 뚜렷이 구별해 식별할 수 있는 「것」이다. 특정한 사람, 회사, 사건이 그 예다.
7. 2.2 Information Concerning Entities and Relationships (Level 1)(https://www.comp.nus.edu.sg/~lingtw/papers/tods76.chen.pdf): 개체들 사이의 연관이다. 예를 들어 「아버지-아들」은 두 「사람」 개체 사이의 관계다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#224).
- [[개체(ER 모델)]], [[관계(ER 모델)]]
