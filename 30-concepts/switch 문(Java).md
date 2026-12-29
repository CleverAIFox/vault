---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["switch statement", "switch-case 문"]
en_label: "switch statement"
definition: "한 식(선택자 식)의 값에 따라 여러 문이나 식 가운데 하나로 제어를 넘기는 Java 문이다."
scope_note: "선택자 식의 자료형은 char, byte, short, int 또는 참조 자료형이어야 한다(§14.11). 본문(switch 블록)은 switch 식(§15.28)과 같은 규칙을 함께 따른다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「Java 문」 노트(문(Java))가 없고, 구문 노트는 Python 정의라 잇지 않는다."
related: ["[[break 문(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# switch 문(Java)

> 한 줄 요약: 값에 따라 여러 갈래 가운데 하나로 가는 문이다.

## 정의
- 한 식(선택자 식)의 값에 따라 여러 문이나 식 가운데 하나로 제어를 넘기는 Java 문이다. [[Java 언어 명세 SE 21(Oracle)]]의 「14.11. The switch Statement」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11).

## 헷갈리는 것·비교
- 선택자 식의 자료형은 char, byte, short, int 또는 참조 자료형이어야 한다(§14.11). 본문(switch 블록)은 switch 식(§15.28)과 같은 규칙을 함께 따른다.

## 관계
- 관련: [[break 문(Java)]]. 자료: §14.15가 레이블 없는 break 문의 대상에 switch 문을 넣는다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「Java 문」 노트(문(Java))가 없고, 구문 노트는 Python 정의라 잇지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `switch-statement`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
