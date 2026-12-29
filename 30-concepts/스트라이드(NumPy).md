---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["strides"]
en_label: "stride"
definition: "1차원인 물리 메모리에서 주어진 인덱스를 메모리 주소에 대응시키는 장치다. N차원 배열의 strides 속성은 원소 N개의 튜플이며, 축 n에서 인덱스를 하나 늘리면 주소에 a.strides[n] 바이트를 더한다."
scope_note: "용어집은 스트라이드가 배열의 dtype과 shape로부터 자동으로 계산되지만 as_strided로 직접 정할 수도 있다고 적는다."
no_broader: "정의와 자료가 상위 개념을 말하지 않음: 정의의 상위어 「장치」는 개념 노트가 없다."
prerequisites: ["[[ndarray]]"]
related: ["[[자료형 객체(NumPy)]]"]
derives_from: ["[[NumPy 문서(NumPy)]]"]
---
# 스트라이드(NumPy)

> 한 줄 요약: 배열 인덱스를 한 칸 옮길 때 메모리에서 몇 바이트 건너뛰는지 나타내는 값.

## 정의
- 1차원인 물리 메모리에서 주어진 인덱스를 메모리 주소에 대응시키는 장치다. N차원 배열의 strides 속성은 원소 N개의 튜플이며, 축 n에서 인덱스를 하나 늘리면 주소에 a.strides[n] 바이트를 더한다. [[NumPy 문서(NumPy)]]의 「stride」 항목을 우리말로 옮겼다(https://numpy.org/doc/stable/glossary.html#term-stride).

## 헷갈리는 것·비교
- 용어집은 스트라이드가 배열의 dtype과 shape로부터 자동으로 계산되지만 as_strided로 직접 정할 수도 있다고 적는다.

## 관계
- 먼저 알 것: [[ndarray]]. 자료: 인용문이 N차원 배열의 strides 속성을 설명한다.
- 관련: [[자료형 객체(NumPy)]]. 자료: 용어집 stride 항목이 스트라이드는 배열의 dtype과 shape로부터 자동으로 계산된다고 적는다.
- 상위 없음: 정의와 자료가 상위 개념을 말하지 않음: 정의의 상위어 「장치」는 개념 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `stride`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
