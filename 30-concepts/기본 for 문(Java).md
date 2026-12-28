---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["basic for statement"]
en_label: "basic for statement"
definition: "초기화 코드를 한 번 실행한 뒤, 식의 값이 false가 될 때까지 식, 문, 갱신 코드를 되풀이해 실행하는 Java의 반복문이다."
scope_note: "for 문에는 이것과 향상된 for 문 두 형태가 있다(§14.14). 교안의 「for 문」은 대개 이 형태를 가리킨다."
broader_generic: ["[[반복문(Java)]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 기본 for 문(Java)

> 한 줄 요약: 초기화·조건·갱신을 머리에 두고 되풀이하는 for 문이다.

## 정의
- 초기화 코드를 한 번 실행한 뒤, 식의 값이 false가 될 때까지 식, 문, 갱신 코드를 되풀이해 실행하는 Java의 반복문이다. [[Java 언어 명세 SE 21(Oracle)]]의 「14.14.1. The basic for Statement」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.1).

## 헷갈리는 것·비교
- for 문에는 이것과 향상된 for 문 두 형태가 있다(§14.14). 교안의 「for 문」은 대개 이 형태를 가리킨다.
- [[향상된 for 문(Java)]]은 배열이나 Iterable의 원소를 차례로 도는 다른 형태다.

## 관계
- 상위(종류): [[반복문(Java)]]. 자료: §14.16이 for 문을 반복문(iteration statement)의 하나로 들고, §14.14가 기본 for 문을 for 문의 한 형태로 든다.

## 키워드 출처
- vault#36 교안 키워드 `for-loop`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
