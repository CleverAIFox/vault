---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Java 문", "Java statement"]
en_label: "statement (Java)"
definition: "Java 프로그램의 실행 순서를 제어하는 프로그램 요소로, 효과를 위해 실행되며 값을 갖지 않는다. 다른 문을 하위 문으로 품을 수 있다."
scope_note: "JLS는 지역 클래스·인터페이스 선언이 문이 아니라고 적는다(14장 머리말)."
broader_partitive: ["[[컴퓨터 프로그램]]"]
related: ["[[구문]]"]
derives_from: ["[[Java 언어 명세 SE 21(Oracle)]]"]
---
# 문(Java)

> 한 줄 요약: Java 프로그램이 무엇을 어떤 순서로 할지 정하는 한 단위다.

## 정의
- Java 프로그램의 실행 순서를 제어하는 프로그램 요소로, 효과를 위해 실행되며 값을 갖지 않는다. 다른 문을 하위 문으로 품을 수 있다. [[Java 언어 명세 SE 21(Oracle)]]의 「14. Blocks, Statements, and Patterns(장 머리말)」 설명에서 정리함(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html).

## 헷갈리는 것·비교
- JLS는 지역 클래스·인터페이스 선언이 문이 아니라고 적는다(14장 머리말).
- [[구문]]은 Python 용어집의 statement다. [[식(Java)]]은 값을 내거나 변수를 가리키지만 문은 값을 갖지 않는다.

## 관계
- 상위(부분): [[컴퓨터 프로그램]]. 자료: ISO/IEC 2382:2015의 computer program 뜻 (2)가 「syntactic unit that conforms to the rules of a particular programming language and that is composed of declarations and statements or instructions」라 적는다(SEVOCAB, https://pascal.computer.org/sev_display/search.action?term=computer%20program). SEVOCAB statement 뜻 (1)도 「in a programming language」의 문이라 JLS의 statement와 같은 뜻이다.
- 관련: [[구문]]. 자료: 둘 다 프로그래밍 언어의 statement다. 구문 노트는 Python 용어집 정의라 종류 관계로 잇지 않는다(00-hierarchy 구문 칸).
- 하위(종류): [[break 문(Java)]]. 정의 견줌: 정의가 「…넘기는 Java 문이다」로 끝나 상위어가 「Java 문」(문(Java)의 별칭)이다.
- 하위(종류): [[switch 문(Java)]]. 정의 견줌: 정의가 「…제어를 넘기는 Java 문이다」로 끝나 상위어가 「Java 문」이다.
- 하위(종류): [[반복문(Java)]]. 정의 견줌: 정의가 「while 문, do 문, for 문을 함께 이르는 Java 문(statement)의 갈래다」라 상위어가 Java 문이다.
