---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["% 연산자", "remainder operator"]
en_label: "remainder operator %"
definition: "두 피연산자 사이의 암묵적 나눗셈에서 나온 나머지를 내는 Java의 이항 연산자 %다. 왼쪽 피연산자가 피제수, 오른쪽 피연산자가 제수다."
scope_note: "정수 피연산자의 결과는 (a/b)*b+(a%b)가 a와 같도록 정하며, 결과의 부호는 피제수를 따른다(§15.17.3)."
related: ["[[기본 자료형(Java)]]"]
broader_generic: ["[[연산자]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 나머지 연산자(Java)

> 한 줄 요약: 나눗셈의 나머지를 구하는 % 연산자다.

## 정의
- 두 피연산자 사이의 암묵적 나눗셈에서 나온 나머지를 내는 Java의 이항 연산자 %다. 왼쪽 피연산자가 피제수, 오른쪽 피연산자가 제수다. [[Java 언어 명세 SE 21(Oracle)]]의 「15.17.3. Remainder Operator %」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.17.3).

## 헷갈리는 것·비교
- 정수 피연산자의 결과는 (a/b)*b+(a%b)가 a와 같도록 정하며, 결과의 부호는 피제수를 따른다(§15.17.3).

## 관계
- 관련: [[기본 자료형(Java)]]. 자료: §15.17.3이 Java의 나머지 연산자는 C·C++과 달리 부동소수점 피연산자도 받는다고 적는다.
- 상위(종류): [[연산자]]. 정의 견줌: Java의 나머지 연산자는 피연산자에 수학 연산을 적용하는 기호로, 연산자 노트의 정의에 든다.

## 키워드 출처
- vault#36 교안 키워드 `remainder-operator`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
