---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Java 변수", "variable (Java)"]
en_label: "variable (Java)"
definition: "기본 자료형이나 참조 자료형인 컴파일 시점 자료형이 딸린 저장 위치로, 그 값은 대입이나 전위·후위 ++, -- 연산자로 바뀐다."
no_broader: "정의의 상위어 「저장 위치(storage location)」에 해당하는 노트가 없다. [[변수]]는 「값이 바뀔 수 있는 데이터 항목」이라, 한 번만 대입받는 final 변수까지 포함하는 JLS의 변수와 뜻이 달라 잇지 않는다."
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 변수(Java)

> 한 줄 요약: Java에서 자료형이 정해진 값의 저장 자리다.

## 정의
- 기본 자료형이나 참조 자료형인 컴파일 시점 자료형이 딸린 저장 위치로, 그 값은 대입이나 전위·후위 ++, -- 연산자로 바뀐다. [[Java 언어 명세 SE 21(Oracle)]]의 「4.12. Variables」 항목을 우리말로 옮겼다(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12).

## 관계
- 상위 없음: 정의의 상위어 「저장 위치(storage location)」에 해당하는 노트가 없다. [[변수]]는 「값이 바뀔 수 있는 데이터 항목」이라, 한 번만 대입받는 final 변수까지 포함하는 JLS의 변수와 뜻이 달라 잇지 않는다.
- 하위(종류): [[final 변수(Java)]]. 정의 견줌: 정의가 「…한 번만 값을 대입받을 수 있는 변수다」로 끝나고, 노트의 「상위 없음」이 바로 「JLS 뜻의 변수(Java)」를 상위로 든다. JLS 4.12.4도 「A variable can be declared final」이라 적는다.
- 하위(종류): [[필드(Java)]]. 정의 견줌: 정의가 「필드 선언으로 도입되는 클래스의 변수다」로, 상위어가 JLS 뜻의 변수다. JLS 4.12.3은 인터페이스 선언 안의 필드도 클래스 변수(class variable)라 적어(「A class variable is a field declared using the keyword static within a class declaration, or with or without the keyword static within an interface declaration」), 모든 필드가 JLS의 변수다.

## 헷갈리는 것·비교
- [[변수]](SEVOCAB)는 값이 바뀔 수 있는 데이터 항목이고, JLS의 변수는 final 변수와 인터페이스의 상수 필드도 포함한다(4.12.3, 4.12.4).
