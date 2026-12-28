---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2
creator: ["Jakarta Persistence Team"]
claim: "Java 객체와 관계형 데이터베이스 사이의 영속성·매핑 API와 그 어노테이션(GeneratedValue 등)의 의미를 정한다."
checked: 2026-12-28
---
# Jakarta Persistence 3.2 명세(Eclipse Foundation)

> 한 줄 요약: Java 객체와 관계형 데이터베이스 사이의 영속성·매핑 API와 그 어노테이션(GeneratedValue 등)의 의미를 정한다.

## 출처
- Jakarta Persistence 3.2, 2024-04-10
- 읽은 곳: https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2 11.1.21절 (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 11.1.21. GeneratedValue Annotation(https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2#generatedvalue): 기본 키 값을 만드는 생성 전략으로, GeneratedValue 어노테이션으로 지정하며 그 유형은 GenerationType 열거형의 TABLE, SEQUENCE, IDENTITY, UUID, AUTO로 정해진다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[기본 키 생성 전략(Jakarta Persistence)]]
