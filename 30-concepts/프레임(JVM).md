---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: "frame (Java Virtual Machine)"
definition: "데이터와 중간 결과를 저장하고, 동적 링크, 메서드의 값 반환, 예외 발송을 수행하는 데 쓰인다."
scope_note: "JVM 명세는 이것을 stack frame이 아니라 frame이라 부르며, 프레임은 스레드의 Java Virtual Machine stack에서 할당된다고 적는다(§2.6)."
related: ["[[메서드]]"]
derives_from: ["[[Java 가상 머신 명세 SE 21(Oracle)]]"]
---
# 프레임(JVM)

> 한 줄 요약: 메서드를 부를 때마다 JVM 스택에 생기는 작업 공간.

## 정의
- 데이터와 중간 결과를 저장하고, 동적 링크, 메서드의 값 반환, 예외 발송을 수행하는 데 쓰인다. [[Java 가상 머신 명세 SE 21(Oracle)]]의 「2.6. Frames」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.6).

## 헷갈리는 것·비교
- JVM 명세는 이것을 stack frame이 아니라 frame이라 부르며, 프레임은 스레드의 Java Virtual Machine stack에서 할당된다고 적는다(§2.6).

## 관계
- 관련: [[메서드]]. 자료: §2.6이 메서드가 호출될 때마다 새 프레임이 만들어지고 메서드 호출이 끝나면 없어진다고 적는다.

## 키워드 출처
- vault#36 교안 키워드 `stack-frame`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
