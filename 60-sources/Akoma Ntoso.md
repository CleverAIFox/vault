---
type: source
created: 2026-12-24
area: [methods]
subject: [ccs/information-systems, local/law]
tags: []
dc_type: Text
access: public
basis: claim
url: https://docs.oasis-open.org/legaldocml/akn-core/v1.0/os/part1-vocabulary/akn-core-v1.0-os-part1-vocabulary.html
creator: ["OASIS LegalDocumentML (LegalDocML) TC", "Monica Palmirani", "Fabio Vitali"]
part_of: []
claim: 의회·법원 문서를 위한 XML 표준으로, 법적 자원을 FRBR의 네 층으로 참조한다. 개정이 시행된 시점의 판은 같은 Work의 다른 Expression이다.
checked: 2026-12-24
archive:
---
# Akoma Ntoso

> 한 줄 요약: 법안·법령·판결을 XML로 표현하는 OASIS 표준(LegalDocML). 법령의 판을 Work와 Expression으로 나누는 대응이 표준 문서에 명시돼 있다.

## 출처
- 저자·기관: OASIS LegalDocumentML(LegalDocML) TC. 의장 Fabio Vitali, Monica Palmirani(University of Bologna-CIRSFID). Akoma Ntoso Version 1.0. Part 1: XML Vocabulary. OASIS Standard, 2018-08-29. 권위본은 HTML이다.

## 핵심 세 줄
1. 4.1.3절 FRBR: 법적 자원에 관한 모든 기술은 IFLA FRBR의 네 층 중 하나를 가리킨다.
2. WORK는 법적 자원의 추상 개념(예: act 3 of 2005). EXPRESSION은 언어·판 등 어떤 이유로든 내용이 정해지고 서로 다른 WORK의 판(예: 2006-07-03 시행된 개정을 반영한 act 3 of 2005). MANIFESTATION은 EXPRESSION의 전자·물리 형식(Word, XML, PDF). ITEM은 어딘가에 저장된 개별 파일.
3. 법안 작성, 개정, 관보 공포, 통합(consolidation), 두 판의 비교 등 입법 생애주기 전체를 지원한다. 판결도 표현한다.

## 절별 요약
- 5.9.5절: workflow 단계(독회 등)가 늘 Expression을 바꾸지는 않는다. 새 Expression이 생기면 연결된 workflow 단계를 함께 기록한다. lifecycle 블록은 개정 같은 사건(eventRef)과 날짜를 적는다.
- Part 2(명세)와 명명 규칙(Naming Convention)은 이번에 읽지 않았다(**확인 필요**: 조문 단위 식별자 규칙).

## 내 생각
- [[규범 버전]]의 대응(조문 = Work, 시점별 문안 = Expression)이 법령 XML 표준에서도 같은 방향임을 확인했다. 다만 이 표준의 예는 법령 전체 단위이고, 조 단위 Work를 따로 두는지는 명명 규칙을 봐야 한다.

## 어디에 쓸까
- [[규범 버전]]
- [[IFLA LRM]]
