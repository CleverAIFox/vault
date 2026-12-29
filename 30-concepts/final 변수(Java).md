---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["final variable"]
en_label: "final variable"
definition: "final로 선언되어 한 번만 값을 대입받을 수 있는 변수다."
scope_note: "final 변수가 객체 참조를 담으면 변수는 늘 같은 객체를 가리키지만 그 객체의 상태는 바뀔 수 있다(§4.12.4)."
no_broader: "정의의 상위어 「변수」가 vault 변수 노트(값이 바뀔 수 있는 데이터 항목)와 뜻이 다르다. final 변수는 한 번만 대입받으므로 잇지 않는다. JLS 뜻의 「변수(Java)」 노트가 없다."
related: ["[[final 수식어(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# final 변수(Java)

> 한 줄 요약: 한 번만 값을 넣을 수 있는 변수다.

## 정의
- final로 선언되어 한 번만 값을 대입받을 수 있는 변수다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.12.4. final Variables」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12.4).

## 헷갈리는 것·비교
- final 변수가 객체 참조를 담으면 변수는 늘 같은 객체를 가리키지만 그 객체의 상태는 바뀔 수 있다(§4.12.4).
- 상수 변수(constant variable)는 기본 자료형이나 String 자료형이면서 상수식으로 초기화된 final 변수로, 더 좁은 개념이다(§4.12.4). 교안의 「상수」는 이것과 겹친다.

## 관계
- 상위 없음: 정의의 상위어 「변수」가 vault 변수 노트(값이 바뀔 수 있는 데이터 항목)와 뜻이 다르다. final 변수는 한 번만 대입받으므로 잇지 않는다. JLS 뜻의 「변수(Java)」 노트가 없다.
- 관련: [[final 수식어(Java)]]. 자료: JLS 4.12.4가 변수를 final로 선언할 수 있다고 적어, final 변수는 이 수식어를 붙인 변수다.

## 키워드 출처
- vault#36 교안 키워드 `final-variable`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
