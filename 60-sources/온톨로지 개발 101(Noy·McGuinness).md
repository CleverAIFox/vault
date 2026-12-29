---
type: source
created: 2026-12-28
area: [methods]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://protege.stanford.edu/publications/ontology_development/ontology101.pdf
creator: ["Natalya F. Noy", "Deborah L. McGuinness"]
claim: 온톨로지는 먼저 그 지식 베이스가 답해야 할 질문(competency questions)으로 범위를 정하고 나중에 그 질문으로 시험하며, 클래스 위계는 「종류」 관계로만 쌓고 순환을 두지 않고, 같은 개념의 다른 이름은 클래스를 나누지 않고 동의어로 붙인다.
checked: 2026-12-28
---
# 온톨로지 개발 101(Noy·McGuinness)

> 한 줄 요약: Protégé를 만든 Stanford 쪽의 온톨로지 입문 안내서다. 질문 목록으로 범위를 정하고, 단계를 되풀이하며 만들고, 위계를 「종류」 관계로 검사하는 규칙을 적는다.

## 출처
- 저자·기관: Natalya F. Noy, Deborah L. McGuinness(Stanford University)
- 원제: Ontology Development 101: A Guide to Creating Your First Ontology
- 판: PDF에 연도와 보고서 번호가 적혀 있지 않다. 「Stanford KSL 기술 보고서 KSL-01-05(2001)」로 흔히 인용하지만 이번에 읽은 PDF로는 확인하지 못했다(확인 필요). 심사를 거친 논문이 아니라 안내서다.
- 읽은 곳: Protégé 누리집의 PDF 전체(25쪽, 2026-12-28). 같은 쪽의 HTML 판 앞부분과 맞는 것을 보았다.
- 종류를 originator로 둔 까닭: 이 단계별 방법을 내놓은 저자들의 원전이다. 그 안의 competency questions는 Grüninger·Fox(1995)를 인용한다.

## 핵심
1. 질문으로 범위를 정한다(3절 1단계 「Competency questions」): 그 온톨로지에 기댄 지식 베이스가 답해야 할 질문을 대강 적는다. 이 질문이 나중에 「litmus test」가 된다. 답에 필요한 정보가 온톨로지에 있는지, 어느 정도 상세해야 하는지를 본다. 질문 목록은 다 갖출 필요가 없는 초안이다.
2. 만드는 순서(3절): 범위 정하기 → 기존 온톨로지 재사용 검토 → 중요한 용어 나열 → 클래스와 위계 → 속성(slot) → 속성의 제약(facet) → 인스턴스. 개발은 반드시 되풀이하는 과정이고, 영역을 모델링하는 정답 하나는 없다고 적는다.
3. 위계는 「is-a」, 곧 「kind-of」다(4.1절): A의 모든 인스턴스가 B의 인스턴스이면 A는 B의 하위 클래스다. 이 관계는 추이적이다. PDF 판의 4.1절 문장은 이 방향이다. 같은 쪽의 HTML 판은 이 문장의 A와 B가 뒤바뀌어 있다는 대조 보고가 있다(vault#214). 예(Chardonnay는 White wine의 하위)는 두 판 모두 이 방향을 받친다.
3-1. 단수와 복수를 위·아래로 두지 않는다(4.1절): Wines 아래에 Wine을 두는 것은 잘못이다. 한 Wine은 Wines의 한 종류가 아니다. 이런 잘못을 피하려고 클래스 이름은 늘 단수나 늘 복수로 맞춘다.
4. 순환을 두지 않는다(4.1절): A와 B가 서로의 하위 클래스이면 둘이 같다고 선언하는 것과 같다.
5. 이름과 개념을 나눈다(4.1절): 클래스는 낱말이 아니라 개념을 나타낸다. 동의어는 다른 클래스가 아니며, 동의어·번역 목록을 한 클래스에 붙인다.
6. 형제는 같은 일반성 수준이어야 한다(4.2절). 뿌리에 있는 형제는 예외로, 비슷한 개념일 필요가 없다(같은 절, 2026-12-29 PDF로 확인, vault#36).
7. 새 클래스를 만드는 때(4.4절): 하위 클래스는 보통 상위에 없는 속성이나 다른 제약을 갖거나 다른 관계에 참여한다. 보통은 상위 클래스에 대해 말할 수 없는 무언가가 있을 때만 새 클래스를 둔다. 예외로, 용어 위계(질병 분류처럼 속성 없는 용어의 위계)의 클래스는 새 속성이 없어도 된다. 위계로 두면 둘러보기 쉽고 알맞은 일반성 수준을 고르기 쉽기 때문이다. 전문가들이 흔히 구별하는 개념도 속성 없이 클래스로 둘 수 있다.

## 어디에 쓸까
- [[온톨로지 품질 개선(시험 질문 먼저)]]: 시험 질문을 먼저 만들고 그것으로 채점하는 근거, 위계 검사 규칙의 근거.
- vault#214
