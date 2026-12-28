---
type: source
created: 2026-12-28
area: [methods]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://geneontology.org/docs/ontology-relations/
creator: ["GO Consortium"]
claim: Gene Ontology는 관계마다 뜻을 정의해 두며, is a는 하위 유형 관계로 구조의 뼈대이고, part of는 B가 있는 곳이면 언제나 A의 부분으로 있을 때만 붙여, 두 관계로는 주석을 위로 묶어도 안전하다.
checked: 2026-12-28
---
# Gene Ontology 관계(GO)

> 한 줄 요약: Gene Ontology 공식 문서의 관계 쪽이다. 용어 사이 관계의 종류와 뜻, 어느 관계로 주석을 위로 묶어도 되는지를 적는다.

## 출처
- 저자·기관: GO Consortium(geneontology.org)
- 판: 쪽에 고친 날짜가 없다. 바닥글은 1999-2026이다.
- 읽은 곳: https://geneontology.org/docs/ontology-relations/ 본문 전체(2026-12-28)

## 핵심
1. 용어마다 정의가 있듯이 용어 사이 관계도 종류를 나누고 정의한다.
2. is a가 구조의 뼈대다. A is a B는 A가 B의 하위 유형이라는 뜻이다. 뿌리 용어를 빼면 모든 용어가 다른 용어와 is a 관계를 갖는다.
3. part of는 B가 반드시 A의 부분일 때만 붙인다. B가 있는 곳이면 늘 A의 부분으로 있고, B가 있으면 A도 있다.
4. is a와 part of로는 주석을 위로 묶어도 안전하다. has part로는 묶으면 안 된다.

## 어디에 쓸까
- [[온톨로지 품질 개선(시험 질문 먼저)]]: 관계 종류마다 뜻을 정하고, 위계(종류·부분)를 쓸 때의 엄격한 조건.
- vault#214
