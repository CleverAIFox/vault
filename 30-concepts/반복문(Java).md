---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["iteration statement"]
en_label: "iteration statement"
definition: "while 문, do 문, for 문을 함께 이르는 Java 문(statement)의 갈래다."
scope_note: "JLS는 이 이름을 continue 문 절에서 정의한다. for 문에는 기본 for 문과 향상된 for 문이 모두 든다(§14.14)."
related: ["[[break 문(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 반복문(Java)

> 한 줄 요약: Java에서 while·do·for 문을 묶어 부르는 이름이다.

## 정의
- while 문, do 문, for 문을 함께 이르는 Java 문(statement)의 갈래다. [[Java 언어 명세 SE 21(Oracle)]]의 「14.16. The continue Statement」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.16).

## 헷갈리는 것·비교
- JLS는 이 이름을 continue 문 절에서 정의한다. for 문에는 기본 for 문과 향상된 for 문이 모두 든다(§14.14).
- [[구문]]은 Python 용어집에서 온 일반적인 문(statement) 개념이다.

## 관계
- 하위(종류): [[기본 for 문(Java)]]. 자료: §14.16이 for 문을 반복문(iteration statement)의 하나로 들고, §14.14가 기본 for 문을 for 문의 한 형태로 든다.
- 하위(종류): [[향상된 for 문(Java)]]. 자료: §14.14가 향상된 for 문을 for 문의 한 형태로 들고, §14.16이 for 문을 반복문으로 정한다.
- 이것을 먼저 알아야 하는 것: [[continue 문(Java)]]. 자료: §14.16이 continue 문은 while, do, for 문 안에만 나올 수 있다고 정한다.
- 관련: [[break 문(Java)]]. 자료: §14.15가 레이블 없는 break 문은 가장 안쪽의 switch, while, do, for 문으로 제어를 넘긴다고 정한다.

## 키워드 출처
- vault#36 교안 키워드 `loop-statement`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
