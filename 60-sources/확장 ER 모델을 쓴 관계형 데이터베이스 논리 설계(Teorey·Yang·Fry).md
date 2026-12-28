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
url: https://doi.org/10.1145/7474.7475
creator: ["Toby J. Teorey", "Dongqing Yang", "James P. Fry"]
claim: "확장 ER 모델로 요구를 개념화하고, 기본 ER 구성 요소별 변환 규칙으로 후보 관계를 만든 뒤 정규화하는 관계형 데이터베이스 논리 설계 방법론을 정의한다."
checked: 2026-12-28
---
# 확장 ER 모델을 쓴 관계형 데이터베이스 논리 설계(Teorey·Yang·Fry)

> 한 줄 요약: 확장 ER 모델로 요구를 개념화하고, 기본 ER 구성 요소별 변환 규칙으로 후보 관계를 만든 뒤 정규화하는 관계형 데이터베이스 논리 설계 방법론을 정의한다.

## 출처
- Toby J. Teorey, Dongqing Yang, James P. Fry, A Logical Design Methodology for Relational Databases Using the Extended Entity-Relationship Model, ACM Computing Surveys 18(2), 197–222, 1986, doi:10.1145/7474.7475
- 읽은 곳: https://www.comp.nus.edu.sg/~lingtw/papers/teorey.pdf (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 설계는 요구 분석과 EER 모델링, EER을 관계로 변환, 관계의 정규화 세 단계로 이어지고 그 뒤 물리 설계로 간다(199쪽 그림 1).
2. 질의·갱신의 처리 효율은 물리 설계의 일로 보고 다루지 않는다(199쪽).
3. 다대다 관계에는 두 개체의 기본 키를 가진 관계 릴레이션이 필요하다(208쪽).
4. 이진·단항 다대다 관계와 삼항 이상 관계는 늘 관계 릴레이션이 된다(208쪽).
5. 조인을 미리 구체화해 중복을 더하면 질의는 빨라질 수 있지만 저장·갱신·참조 무결성 비용이 늘고 반정규화가 생길 수 있다(220쪽).
6. 3.1 Transformation Rules(https://www.comp.nus.edu.sg/~lingtw/papers/teorey.pdf): 관계로 이어진 모든 개체의 외래 키를 가진 관계(릴레이션)다. 이진 다대다 관계, 단항 다대다 관계, 삼항 이상의 모든 관계를 변환하면 늘 생긴다.
7. 2. EER Modeling of Requirements (Step 1)(https://www.comp.nus.edu.sg/~lingtw/papers/teorey.pdf): 기업의 데이터 요구를 밝히고, 그 데이터 요구를 모델링하는 데 필요한 객체와 그 연관에 관한 정보를 기술하고, 데이터베이스에서 실행할 트랜잭션의 유형을 정하는 것을 목적으로 하는 요구사항 분석이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#224).
- [[연결 테이블]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[요구사항 분석(데이터베이스)]]
