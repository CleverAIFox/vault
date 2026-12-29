---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
alt_labels: ["primary key generation strategy"]
en_label: "primary key generation strategy"
definition: "기본 키 값을 만드는 생성 전략으로, GeneratedValue 어노테이션으로 지정하며 그 유형은 GenerationType 열거형의 TABLE, SEQUENCE, IDENTITY, UUID, AUTO로 정해진다."
scope_note: "명세는 GeneratedValue를 단순 기본 키에만 지원하도록 요구하고, 파생 기본 키에는 쓸 수 없다(같은 절)."
no_broader: "정의의 상위어 「생성 전략」에 해당하는 개념 노트가 없다. 「전략」은 정의가 「방법·방식」으로 끝나는 방법 칸에 들지 않는다."
prerequisites: ["[[기본 키]]", "[[어노테이션(Java)]]"]
derives_from: ["[[Jakarta Persistence 3.2 명세(Eclipse Foundation)]]"]
---
# 기본 키 생성 전략(Jakarta Persistence)

> 한 줄 요약: Jakarta Persistence에서 기본 키 값을 만드는 방식을 GeneratedValue로 정한다.

## 정의
- 기본 키 값을 만드는 생성 전략으로, GeneratedValue 어노테이션으로 지정하며 그 유형은 GenerationType 열거형의 TABLE, SEQUENCE, IDENTITY, UUID, AUTO로 정해진다. [[Jakarta Persistence 3.2 명세(Eclipse Foundation)]]의 「11.1.21. GeneratedValue Annotation」 항목을 우리말로 옮겼다(https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2#generatedvalue).

## 헷갈리는 것·비교
- 명세는 GeneratedValue를 단순 기본 키에만 지원하도록 요구하고, 파생 기본 키에는 쓸 수 없다(같은 절).

## 관계
- 먼저 알 것: [[기본 키]]. 자료: 정의 문장이 primary keys의 값을 만드는 전략이라고 적는다.
- 먼저 알 것: [[어노테이션(Java)]]. 자료: 정의 문장이 이 전략을 GeneratedValue annotation으로 지정한다고 적는다.
- 상위 없음: 정의의 상위어 「생성 전략」에 해당하는 개념 노트가 없다. 「전략」은 정의가 「방법·방식」으로 끝나는 방법 칸에 들지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `surrogate-key-generation`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
