---
type: source
created: 2026-12-28
area: ["computing", "construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://docs.oracle.com/javase/specs/jvms/se21/html/
creator: ["Oracle"]
claim: "JVM의 구조와 실행 시 데이터 영역(JVM 스택, 프레임 등)을 정의한다."
checked: 2026-12-28
---
# Java 가상 머신 명세 SE 21(Oracle)

> 한 줄 요약: JVM의 구조와 실행 시 데이터 영역(JVM 스택, 프레임 등)을 정의한다.

## 출처
- Java SE 21 Edition
- 읽은 곳: https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html 2026-12-28 (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. 2.5.2. Java Virtual Machine Stacks(https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.5.2): Java Virtual Machine 스레드마다 그 스레드와 같은 때에 만들어지는 전용 스택으로, 프레임을 저장한다.
2. 2.6. Frames(https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.6): 데이터와 중간 결과를 저장하고, 동적 링크, 메서드의 값 반환, 예외 발송을 수행하는 데 쓰인다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[Java Virtual Machine 스택]], [[프레임(JVM)]]
