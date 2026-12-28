---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["enhanced for statement", "for-each 문"]
en_label: "enhanced for statement"
definition: "머리에 지역 변수 하나를 선언하고, 되풀이할 때마다 그 변수를 식이 내는 배열이나 Iterable의 다음 원소로 초기화하는 Java의 for 문 형태다."
scope_note: "JLS는 따로 정의 문장을 두지 않아, 머리 선언과 실행을 설명한 문장에서 정의를 옮겼다. 「for-each 문」은 흔히 쓰는 별칭이다(확인 필요: JLS 본문에는 없는 이름)."
broader_generic: ["[[반복문(Java)]]"]
prerequisites: ["[[배열(Java)]]"]
related: ["[[이터러블]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 향상된 for 문(Java)

> 한 줄 요약: 배열이나 Iterable의 원소를 하나씩 꺼내 도는 for 문이다.

## 정의
- 머리에 지역 변수 하나를 선언하고, 되풀이할 때마다 그 변수를 식이 내는 배열이나 Iterable의 다음 원소로 초기화하는 Java의 for 문 형태다. [[Java 언어 명세 SE 21(Oracle)]]의 「14.14.2. The enhanced for statement」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.2).

## 헷갈리는 것·비교
- JLS는 따로 정의 문장을 두지 않아, 머리 선언과 실행을 설명한 문장에서 정의를 옮겼다. 「for-each 문」은 흔히 쓰는 별칭이다(확인 필요: JLS 본문에는 없는 이름).

## 관계
- 상위(종류): [[반복문(Java)]]. 자료: §14.14가 향상된 for 문을 for 문의 한 형태로 들고, §14.16이 for 문을 반복문으로 정한다.
- 먼저 알 것: [[배열(Java)]]. 자료: §14.14.2가 식의 자료형이 배열 자료형이거나 Iterable의 하위 자료형이어야 한다고 정한다.
- 관련: [[이터러블]]. 정의 견줌: 향상된 for 문이 도는 대상인 Iterable은 원소를 하나씩 돌려주는 객체라는 점에서 이터러블과 같은 생각이다.

## 키워드 출처
- vault#36 교안 키워드 `enhanced-for-loop`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
