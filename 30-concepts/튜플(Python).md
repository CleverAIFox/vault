---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["tuple"]
en_label: "tuple"
definition: "불변 시퀀스로, 보통 성질이 서로 다른 데이터의 모음을 담는 데 쓴다. 집합이나 딕셔너리에 넣을 수 있어야 하는 경우처럼 같은 성질 데이터의 불변 시퀀스가 필요할 때도 쓴다."
broader_generic: ["[[시퀀스]]"]
related: ["[[리스트(Python)]]", "[[enumerate(Python)]]"]
derives_from: ["[[Python 표준 라이브러리 문서(Python)]]"]
---
# 튜플(Python)

> 한 줄 요약: 바꿀 수 없는 Python 시퀀스다.

## 정의
- 불변 시퀀스로, 보통 성질이 서로 다른 데이터의 모음을 담는 데 쓴다. 집합이나 딕셔너리에 넣을 수 있어야 하는 경우처럼 같은 성질 데이터의 불변 시퀀스가 필요할 때도 쓴다. [[Python 표준 라이브러리 문서(Python)]]의 「Tuples」 항목을 우리말로 옮겼다(https://docs.python.org/3/library/stdtypes.html#typesseq-tuple).

## 헷갈리는 것·비교
- 관계형 데이터베이스의 튜플(행)과 다르다.

## 관계
- 상위(종류): [[시퀀스]]. 자료: 문서가 'Tuples are immutable sequences'라고 적는다.
- 관련: [[enumerate(Python)]]. 자료: 문서가 반복마다 개수와 값을 담은 튜플을 돌려준다고 적는다.
- 관련: [[리스트(Python)]]. 정의 견줌: 리스트는 변경 가능한 시퀀스이고 튜플은 불변 시퀀스다.

## 키워드 출처
- vault#36 교안 키워드 `tuple-type`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
