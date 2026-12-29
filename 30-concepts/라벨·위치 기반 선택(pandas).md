---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/information-systems"]
tags: []
en_label: "label- and position-based selection (pandas)"
definition: "pandas에서 주로 라벨에 기반해 고르는 .loc과 주로 정수 위치(축의 0부터 길이-1까지)에 기반해 고르는 .iloc이다. 둘 다 불리언 배열로도 쓸 수 있다."
no_broader: "정의가 .loc과 .iloc 두 접근자를 나열할 뿐 상위어를 말하지 않는다."
prerequisites: ["[[인덱스(pandas)]]"]
derives_from: ["[[pandas 문서(pandas)]]"]
---
# 라벨·위치 기반 선택(pandas)

> 한 줄 요약: pandas에서 라벨(.loc)이나 정수 위치(.iloc)로 데이터를 고르는 방식이다.

## 정의
- pandas에서 주로 라벨에 기반해 고르는 .loc과 주로 정수 위치(축의 0부터 길이-1까지)에 기반해 고르는 .iloc이다. 둘 다 불리언 배열로도 쓸 수 있다. [[pandas 문서(pandas)]]의 「User Guide > Indexing and selecting data > Different choices for indexing」 항목을 우리말로 옮겼다(https://pandas.pydata.org/docs/user_guide/indexing.html#different-choices-for-indexing).

## 관계
- 먼저 알 것: [[인덱스(pandas)]]. 자료: 같은 절이 .loc의 입력 5를 「a label of the index」로 해석한다고 적어 라벨은 인덱스의 라벨이다.
- 상위 없음: 정의가 .loc과 .iloc 두 접근자를 나열할 뿐 상위어를 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `label-based-selection`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
