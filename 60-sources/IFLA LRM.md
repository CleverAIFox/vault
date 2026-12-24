---
type: source
created: 2026-12-23
area: [methods]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
url: https://doi.org/10.82487/ifla.40.2
creator: ["IFLA FRBR Review Group", "Pat Riva", "Patrick Le Boeuf", "Maja Žumer"]
part_of: []
claim: 서지 자료를 기술하는 상위 개념 모델로, FRBR·FRAD·FRSAD를 하나로 합쳤다. 자료를 추상적 저작부터 개별 사본까지 층으로 나눠 기술한다.
checked: 2026-12-24
archive:
---
# IFLA LRM

> 한 줄 요약: IFLA의 도서관 참조 모델. 자료 노트가 판본이 아니라 저작 하나를 가리키는 근거다.

## 출처
- 저자·기관: IFLA FRBR Review Group 통합 편집 그룹(Pat Riva, Patrick Le Boeuf, Maja Žumer). 2024년판(버전 2, 2024-07). 이전판은 2017-08판(파일 이름 기준 2017-12 수정본)

## 핵심 세 줄
1. FRBR(자료), FRAD(전거), FRSAD(주제) 세 모델을 하나의 상위 개념 모델로 합쳤다.
2. 자료를 추상적 저작에서 구체적 사본까지 네 층으로 나눠 본다: LRM-E2 Work, LRM-E3 Expression, LRM-E4 Manifestation, LRM-E5 Item(2017-12판 4.1절 표 4.2, pp.21-28에서 확인).
3. IFLA 저장소에서 누구나 내려받을 수 있다.

## 절별 요약
- 확인 범위(2026-12-23): IFLA 저장소의 판 목록으로 2024년판이 최신임을 확인했다. 본문 PDF는 읽지 못했다.
- 확인 범위(2026-12-24): 2017-08판(2017-12 수정본) 본문 PDF를 읽었다(ifla.org 파일 ifla-lrm-august-2017_rev201712.pdf). 2024년판 본문은 읽지 않았으므로 아래 내용이 2024년판에서 바뀌었는지는 **확인 필요**.
- 정의(표 4.2): Work는 "The intellectual or artistic content of a distinct creation"(p.21). Expression은 "A distinct combination of signs conveying intellectual or artistic content"(p.23). Manifestation은 같은 내용과 물리적 형식을 공유한다고 보는 운반체 전체의 집합, Item은 내용을 전하는 기호를 담은 개별 대상이다. 네 개체는 서로 겹치지 않는다(disjoint).
- 관계(p.65): LRM-R2 Work is realized through Expression(1 대 다), LRM-R3 Expression is embodied in Manifestation(다 대 다), LRM-R4 Manifestation is exemplified by Item(1 대 다). 각 Expression은 정확히 한 Work를 실현한다.
- 새 Expression과 새 Work의 경계(pp.22-24): 텍스트를 개정하거나 고치면 그 결과는 같은 Work의 새 Expression이다. 철자·문장부호 수정 같은 작은 변경은 같은 Expression 안의 변이로 볼 수 있다. 상당한 독립적 지적 노력이 들어가면(번안, 패러디, 요약 등) 원저작과 변형 관계에 있는 새 Work다.

## 내 생각
- 표준·문서처럼 판이 바뀌는 자료는 판마다 노트를 만들지 않고 저작 하나로 두고, checked로 어느 시점의 최신판을 봤는지 남긴다.

## 어디에 쓸까
- [[볼트 스키마 v3]]
- [[규범 버전]]
