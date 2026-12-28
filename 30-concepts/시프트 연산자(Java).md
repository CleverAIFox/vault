---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["shift operator"]
en_label: "shift operators"
definition: "<<(왼쪽 시프트), >>(부호 있는 오른쪽 시프트), >>>(부호 없는 오른쪽 시프트)를 함께 이르는 Java의 연산자다. 왼쪽 피연산자는 옮길 값이고, 오른쪽 피연산자는 옮길 거리다."
scope_note: "단항 수치 승격 뒤 두 피연산자가 모두 기본 정수 자료형이어야 한다(§15.19)."
related: ["[[기본 자료형(Java)]]"]
broader_generic: ["[[연산자]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 시프트 연산자(Java)

> 한 줄 요약: 정수의 비트를 왼쪽이나 오른쪽으로 옮기는 연산자다.

## 정의
- <<(왼쪽 시프트), >>(부호 있는 오른쪽 시프트), >>>(부호 없는 오른쪽 시프트)를 함께 이르는 Java의 연산자다. 왼쪽 피연산자는 옮길 값이고, 오른쪽 피연산자는 옮길 거리다. [[Java 언어 명세 SE 21(Oracle)]]의 「15.19. Shift Operators」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.19).

## 헷갈리는 것·비교
- 단항 수치 승격 뒤 두 피연산자가 모두 기본 정수 자료형이어야 한다(§15.19).

## 관계
- 관련: [[기본 자료형(Java)]]. 자료: §15.19가 시프트 식의 자료형은 왼쪽 피연산자의 승격된 자료형이라 정하고, §4.2.2가 시프트 연산 결과를 int나 long으로 든다.
- 관련: [[기본 자료형(Java)]]. 자료: §4.2.2가 시프트 연산자를 결과가 int나 long인 정수 연산자로 든다.
- 상위(종류): [[연산자]]. 정의 견줌: Java의 시프트 연산자는 피연산자에 연산을 적용하는 기호로, 연산자 노트의 정의에 든다.

## 키워드 출처
- vault#36 교안 키워드 `shift-operator`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
