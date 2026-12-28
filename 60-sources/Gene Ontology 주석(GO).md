---
type: source
created: 2026-12-28
area: [methods, quality]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://geneontology.org/docs/go-annotations/
creator: ["GO Consortium"]
claim: Gene Ontology의 주석은 모두 근거 코드와 참고 문헌을 하나 이상 가져야 하고, 근거 코드는 전문 큐레이터가 검토했는지를 나타내며 검토하지 않은 주석은 「automated」로 구별한다.
checked: 2026-12-28
---
# Gene Ontology 주석(GO)

> 한 줄 요약: Gene Ontology 공식 문서의 주석 쪽이다. 주석 하나가 갖춰야 할 것(참고 문헌, 근거 코드)과 사람이 검토한 주석과 자동 주석의 구별을 적는다.

## 출처
- 저자·기관: GO Consortium(geneontology.org)
- 판: 쪽에 고친 날짜가 없다. 바닥글은 1999-2026이다.
- 읽은 곳: https://geneontology.org/docs/go-annotations/ 본문 전체(2026-12-28). 근거 코드 목록 쪽(guide-go-evidence-codes)은 읽지 않았다.

## 핵심
1. 표준 주석은 적어도 참고 문헌(PMID를 우선, DOI나 GO_REF도 됨)과 GO 근거 코드를 갖는다.
2. 품질 관리: 주석마다 근거 코드와 참고 문헌이 하나 이상 있어야 한다.
3. 근거 코드는 전문 큐레이터가 검토했는지도 나타낸다. 사람이 검토하지 않은 주석은 「automated」라고 부른다.
4. 긍정 주석은 is a와 part of를 따라 상위 용어로 전파된다.
5. 주석이 없다고 그 기능이 없다는 뜻은 아니다. 주석은 지금의 이해를 반영하고 지식이 늘면 고친다.

## 어디에 쓸까
- [[온톨로지 품질 개선(시험 질문 먼저)]]: 관계마다 근거(자료에 적힌 것인지, 정의를 견줘 정한 것인지)를 적고, 사람이 검토한 것과 모델이 만든 것을 구별하는 근거.
- vault#214
