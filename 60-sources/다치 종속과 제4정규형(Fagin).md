---
type: source
created: 2026-12-28
area: ["methods"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: peer-reviewed
url: https://doi.org/10.1145/320557.320571
creator: ["Ronald Fagin"]
claim: "함수 종속을 특수한 경우로 포함하는 다치 종속을 정의하고, 이를 써서 BCNF보다 엄격히 강한 제4정규형을 정의한다."
checked: 2026-12-28
---
# 다치 종속과 제4정규형(Fagin)

> 한 줄 요약: 함수 종속을 특수한 경우로 포함하는 다치 종속을 정의하고, 이를 써서 BCNF보다 엄격히 강한 제4정규형을 정의한다.

## 출처
- Ronald Fagin, Multivalued Dependencies and a New Normal Form for Relational Databases, ACM Transactions on Database Systems 2(3), 262–278, 1977, doi:10.1145/320557.320571
- 읽은 곳: https://www.comp.nus.edu.sg/~lingtw/papers/fagin.pdf (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 다치 종속은 함수 종속을 특수한 경우로 포함한다(262쪽 초록).
2. 관계 S가 함수 종속 EMPLOYEE→SALARY를 따른다는 것은 두 튜플이 EMPLOYEE 열에서 같으면 SALARY 열에서도 같다는 뜻이다(262쪽).
3. 자명하지 않은 함수 종속 X→Y가 성립할 때마다 모든 열 A에 대해 X→A가 성립하면 BCNF다(267쪽).
4. 자명하지 않은 다치 종속 X→→Y가 성립할 때마다 모든 열 A에 대해 X→A가 성립하면 4NF다(267쪽).
5. 4NF인 관계 스키마는 BCNF다(267쪽 정리 2).
6. 보이스-코드 정규형(https://www.comp.nus.edu.sg/~lingtw/papers/fagin.pdf): 자명하지 않은 함수 종속 X→Y가 관계 스키마 R*에서 성립할 때마다 R*의 모든 열 이름 A에 대해 X→A도 성립하는 정규형이다. 직관적으로는 모든 함수 종속이 키에서 나온다.
7. 제4정규형(https://www.comp.nus.edu.sg/~lingtw/papers/fagin.pdf): 자명하지 않은 다치 종속 X→→Y가 관계 스키마 R*에서 성립할 때마다 R*의 모든 열 이름 A에 대해 함수 종속 X→A도 성립하는 정규형이다. 직관적으로는 모든 종속이 키에서 나온다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#224).
- [[정규형]]
