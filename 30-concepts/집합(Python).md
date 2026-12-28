---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["set", "집합형"]
en_label: "set"
definition: "서로 다른 해시 가능 객체들을 순서 없이 모은 객체다. 소속 검사, 시퀀스의 중복 제거, 교집합·합집합·차집합·대칭차집합 계산에 흔히 쓴다."
scope_note: "이 문서 절은 변경 가능한 set과 불변인 frozenset을 함께 다룬다. 이 노트의 대표 대상은 set이다."
broader_generic: ["[[객체]]"]
related: ["[[딕셔너리]]"]
derives_from: ["[[Python 표준 라이브러리 문서(Python)]]"]
---
# 집합(Python)

> 한 줄 요약: 중복 없는 값을 순서 없이 모은 Python 객체다.

## 정의
- 서로 다른 해시 가능 객체들을 순서 없이 모은 객체다. 소속 검사, 시퀀스의 중복 제거, 교집합·합집합·차집합·대칭차집합 계산에 흔히 쓴다. [[Python 표준 라이브러리 문서(Python)]]의 「Set Types — set, frozenset」 항목을 우리말로 옮겼다(https://docs.python.org/3/library/stdtypes.html#types-set).

## 헷갈리는 것·비교
- 이 문서 절은 변경 가능한 set과 불변인 frozenset을 함께 다룬다. 이 노트의 대표 대상은 set이다.

## 관계
- 상위(종류): [[객체]]. 자료: 문서가 'A set object is ...'라고 적는다.
- 관련: [[딕셔너리]]. 자료: 언어 레퍼런스는 집합 원소에 딕셔너리 키와 같은 불변성 규칙이 적용된다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `set-type`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
