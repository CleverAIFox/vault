---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["break statement"]
en_label: "break statement"
definition: "자신을 둘러싼 문 밖으로 제어를 넘기는 Java 문이다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어는 「Java 문」인데, 구문 노트는 Python 용어집의 정의라 뼈대가 Java 문을 잇지 않기로 했다. 「문(Java)」 노트가 없다."
related: ["[[반복문(Java)]]", "[[switch 문(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# break 문(Java)

> 한 줄 요약: 둘러싼 switch 문이나 반복문을 빠져나가게 하는 문이다.

## 정의
- 자신을 둘러싼 문 밖으로 제어를 넘기는 Java 문이다. [[Java 언어 명세 SE 21(Oracle)]]의 「14.15. The break Statement」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.15).

## 헷갈리는 것·비교
- [[반복문(Java)]]은 반복문을 빠져나가지 않고 다음 반복을 시작한다.

## 관계
- 관련: [[switch 문(Java)]]. 자료: §14.15가 레이블 없는 break 문의 대상에 switch 문을 넣는다.
- 관련: [[반복문(Java)]]. 자료: §14.15가 레이블 없는 break 문은 가장 안쪽의 switch, while, do, for 문으로 제어를 넘긴다고 정한다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어는 「Java 문」인데, 구문 노트는 Python 용어집의 정의라 뼈대가 Java 문을 잇지 않기로 했다. 「문(Java)」 노트가 없다.

## 키워드 출처
- vault#36 교안 키워드 `break-statement`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
