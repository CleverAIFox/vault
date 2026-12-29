---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["iteration statement", "기본 for 문(Java)", "basic for statement", "향상된 for 문(Java)", "enhanced for statement", "for-each 문", "continue 문(Java)", "continue statement"]
en_label: "iteration statement"
definition: "while 문, do 문, for 문을 함께 이르는 Java 문(statement)의 갈래다."
scope_note: "JLS는 이 이름을 continue 문 절에서 정의한다. for 문에는 기본 for 문과 향상된 for 문이 모두 든다(§14.14)."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「Java 문」 노트(문(Java))가 없고, 구문 노트는 Python 정의라 잇지 않는다."
prerequisites: ["[[배열(Java)]]"]
related: ["[[break 문(Java)]]", "[[이터러블]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 반복문(Java)

> 한 줄 요약: Java에서 while·do·for 문을 묶어 부르는 이름이다.

## 정의
- while 문, do 문, for 문을 함께 이르는 Java 문(statement)의 갈래다. [[Java 언어 명세 SE 21(Oracle)]]의 「14.16. The continue Statement」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.16).

## 헷갈리는 것·비교
- JLS는 이 이름을 continue 문 절에서 정의한다. for 문에는 기본 for 문과 향상된 for 문이 모두 든다(§14.14).
- [[구문]]은 Python 용어집에서 온 일반적인 문(statement) 개념이다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 비고 |
| --- | --- | --- | --- | --- |
| 기본 for 문(Java) | basic for statement | 초기화 코드를 한 번 실행한 뒤, 식의 값이 false가 될 때까지 식, 문, 갱신 코드를 되풀이해 실행하는 Java의 반복문이다. | [[Java 언어 명세 SE 21(Oracle)]] 「14.14.1. The basic for Statement」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.1 | for 문에는 이것과 향상된 for 문 두 형태가 있다(§14.14). 교안의 「for 문」은 대개 이 형태를 가리킨다. |
| 향상된 for 문(Java) | enhanced for statement | 머리에 지역 변수 하나를 선언하고, 되풀이할 때마다 그 변수를 식이 내는 배열이나 Iterable의 다음 원소로 초기화하는 Java의 for 문 형태다. | [[Java 언어 명세 SE 21(Oracle)]] 「14.14.2. The enhanced for statement」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.2 | JLS는 따로 정의 문장을 두지 않아, 머리 선언과 실행을 설명한 문장에서 정의를 옮겼다. 「for-each 문」은 흔히 쓰는 별칭이다(확인 필요: JLS 본문에는 없는 이름). |
| continue 문(Java) | continue statement | while 문, do 문, for 문인 반복문 안에서만 쓰이며, 제어를 그 반복문의 반복 계속 지점으로 넘기는 Java 문이다. | [[Java 언어 명세 SE 21(Oracle)]] 「14.16. The continue Statement」 https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.16 |  |

## 관계
- 관련: [[break 문(Java)]]. 자료: §14.15가 레이블 없는 break 문은 가장 안쪽의 switch, while, do, for 문으로 제어를 넘긴다고 정한다.
- 먼저 알 것: [[배열(Java)]]. 자료: §14.14.2가 식의 자료형이 배열 자료형이거나 Iterable의 하위 자료형이어야 한다고 정한다. (옛 「향상된 for 문(Java)」에서 옮김)
- 관련: [[이터러블]]. 정의 견줌: 향상된 for 문이 도는 대상인 Iterable은 원소를 하나씩 돌려주는 객체라는 점에서 이터러블과 같은 생각이다. (옛 「향상된 for 문(Java)」에서 옮김)
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「Java 문」 노트(문(Java))가 없고, 구문 노트는 Python 정의라 잇지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `loop-statement`, `for-loop`, `enhanced-for-loop`, `continue-statement`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
