---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["continue statement"]
en_label: "continue statement"
definition: "while 문, do 문, for 문인 반복문 안에서만 쓰이며, 제어를 그 반복문의 반복 계속 지점으로 넘기는 Java 문이다."
prerequisites: ["[[반복문(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# continue 문(Java)

> 한 줄 요약: 반복문의 이번 회차를 건너뛰고 다음 회차로 가게 하는 문이다.

## 정의
- while 문, do 문, for 문인 반복문 안에서만 쓰이며, 제어를 그 반복문의 반복 계속 지점으로 넘기는 Java 문이다. [[Java 언어 명세 SE 21(Oracle)]]의 「14.16. The continue Statement」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.16).

## 헷갈리는 것·비교
- [[break 문(Java)]]은 둘러싼 문을 아예 빠져나간다.

## 관계
- 먼저 알 것: [[반복문(Java)]]. 자료: §14.16이 continue 문은 while, do, for 문 안에만 나올 수 있다고 정한다.

## 키워드 출처
- vault#36 교안 키워드 `continue-statement`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
