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
url: https://doi.org/10.1145/358024.358054
creator: ["William Kent"]
claim: "제1~5정규형을 관계 이론 없이 레코드 설계 지침으로 설명하고, 정규화가 갱신 이상과 불일치를 막지만 조회 성능을 해칠 수 있음을 보인다."
checked: 2026-12-28
---
# 다섯 정규형 안내(Kent)

> 한 줄 요약: 제1~5정규형을 관계 이론 없이 레코드 설계 지침으로 설명하고, 정규화가 갱신 이상과 불일치를 막지만 조회 성능을 해칠 수 있음을 보인다.

## 출처
- William Kent, A Simple Guide to Five Normal Forms in Relational Database Theory, Communications of the ACM 26(2), 120–125, 1983, doi:10.1145/358024.358054
- 읽은 곳: https://www.bkent.net/Doc/simple5.htm (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 정규형은 레코드 설계의 지침이고, 정규화 규칙은 갱신 이상과 데이터 불일치를 막도록 설계되었다(1절).
2. 제1정규형에서는 한 레코드 형의 모든 어커런스가 같은 수의 필드를 가진다(2절).
3. 제2정규형은 키가 아닌 필드가 키의 일부에 대한 사실일 때, 제3정규형은 키가 아닌 다른 필드에 대한 사실일 때 깨진다(3.1–3.2절).
4. 제2·3정규형은 함수 종속으로 정의된다(3.3절).
5. 제4·5정규형은 다치 사실을 다루고, 제5정규형은 더 작은 레코드 형들로 정보를 재구성할 수 없는 상태다(4절).
6. 실제 성능 요구를 고려하면 모든 레코드를 완전히 정규화할 의무는 없다(1절).
7. 3.3 Functional Dependencies(https://www.bkent.net/Doc/simple5.htm): X 값이 같은데 Y 값이 다른 두 레코드가 있으면 안 될 때, 필드 Y가 필드(들) X에 함수적으로 종속한다고 한다. 곧 주어진 X 값은 늘 같은 Y 값과 함께 나타나야 한다.
8. 1 INTRODUCTION(https://www.bkent.net/Doc/simple5.htm): 관계형 데이터베이스 이론이 정의한, 레코드 설계의 지침이다.
9. 제1정규형(https://www.bkent.net/Doc/simple5.htm (2 FIRST NORMAL FORM)): 한 레코드 형의 모든 어커런스가 같은 수의 필드를 가져야 하는 정규형으로, 가변 반복 필드와 반복 그룹을 배제한다.
10. 제5정규형(https://www.bkent.net/Doc/simple5.htm (4.2 Fifth Normal Form)): 대략 말해, 레코드 형의 정보 내용을 더 작은 레코드 형 여러 개(각각 원래 레코드보다 필드가 적은 것)로부터 재구성할 수 없을 때 그 레코드 형이 놓인 정규형이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#224).
- [[함수 종속]], [[정규형]]
