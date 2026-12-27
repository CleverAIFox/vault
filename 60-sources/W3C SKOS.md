---
type: source
created: 2026-12-23
area: [methods]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.w3.org/TR/skos-reference/
creator: ["Alistair Miles", "Sean Bechhofer", "W3C"]
claim: 개념 체계를 개념(Concept), 대표·다른 이름(prefLabel·altLabel), 위계·연관(broader·narrower·related), 정의·범위 주석(definition·scopeNote)으로 표현하는 W3C 표준 어휘다.
checked: 2026-12-26
---
# W3C SKOS

> 한 줄 요약: 시소러스·분류표 같은 지식 조직 체계를 웹에서 공유하려고 W3C가 정한 어휘. 볼트 개념 노트의 틀이다.

## 출처
- 저자·기관: W3C. 편집 Alistair Miles, Sean Bechhofer. W3C Recommendation 2009-08-18(2026-12-23 기준 최신판)

## 핵심
1. 개념 하나를 skos:Concept으로 두고, 이름(prefLabel·altLabel), 정의(definition), 범위 주석(scopeNote)을 붙인다.
2. 개념 사이는 위계(broader·narrower)와 연관(related)으로 잇는다. 위계의 종류는 구분하지 않는다.
3. 개념 묶음은 ConceptScheme(체계)과 Collection(묶음)으로 나눈다.

## 절별 요약
- 5.4절 무결성 조건 S14: 한 자원은 언어 태그마다 skos:prefLabel 값을 하나까지만 가진다(2026-12-26 원문에서 확인).

## 내 생각
- 위계를 종류 없이 broader 하나로 두는 점은 볼트에 부족하다. 종류는 [[ANSI·NISO Z39.19]]에서 가져온다.

## 어디에 쓸까
- [[볼트 스키마 v3]]
