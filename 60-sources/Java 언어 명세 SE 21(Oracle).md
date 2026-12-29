---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://docs.oracle.com/javase/specs/jls/se21/html/index.html
creator: ["James Gosling", "Bill Joy", "Guy Steele", "Gilad Bracha", "Alex Buckley", "Daniel Smith", "Gavin Bierman"]
claim: "Java 프로그래밍 언어의 어휘 구조, 자료형, 변환, 이름과 접근, 클래스, 인터페이스, 배열, 문, 식의 문법과 의미를 규범으로 정한다."
checked: 2026-12-28
---
# Java 언어 명세 SE 21(Oracle)

> 한 줄 요약: Java 프로그래밍 언어의 어휘 구조, 자료형, 변환, 이름과 접근, 클래스, 인터페이스, 배열, 문, 식의 문법과 의미를 규범으로 정한다.

## 출처
- The Java Language Specification, Java SE 21 Edition, 2023-08-23 (Oracle)
- 읽은 곳: https://docs.oracle.com/javase/specs/jls/se21/html/ 의 jls-3, jls-4, jls-5, jls-6, jls-8, jls-9, jls-10, jls-14, jls-15 (2026-12-28)

## 핵심
1. 14.16. The continue Statement(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.16): while 문, do 문, for 문을 함께 이르는 Java 문(statement)의 갈래다.
2. 14.14.1. The basic for Statement(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.1): 초기화 코드를 한 번 실행한 뒤, 식의 값이 false가 될 때까지 식, 문, 갱신 코드를 되풀이해 실행하는 Java의 반복문이다.
3. 14.14.2. The enhanced for statement(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.14.2): 머리에 지역 변수 하나를 선언하고, 되풀이할 때마다 그 변수를 식이 내는 배열이나 Iterable의 다음 원소로 초기화하는 Java의 for 문 형태다.
4. 14.16. The continue Statement(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.16): while 문, do 문, for 문인 반복문 안에서만 쓰이며, 제어를 그 반복문의 반복 계속 지점으로 넘기는 Java 문이다.
5. 14.15. The break Statement(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.15): 자신을 둘러싼 문 밖으로 제어를 넘기는 Java 문이다.
6. 14.11. The switch Statement(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11): 한 식(선택자 식)의 값에 따라 여러 문이나 식 가운데 하나로 제어를 넘기는 Java 문이다.
7. 4.2. Primitive Types and Values; 4.2.1. Integral Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1): 값이 8비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -128부터 127까지다.
8. 4.2. Primitive Types and Values; 4.2.1. Integral Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1): 값이 16비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -32768부터 32767까지다.
9. 4.2. Primitive Types and Values; 4.2.1. Integral Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1): 값이 32비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -2147483648부터 2147483647까지다.
10. 4.2. Primitive Types and Values; 4.2.1. Integral Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1): 값이 64비트 부호 있는 2의 보수 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 -9223372036854775808부터 9223372036854775807까지다.
11. 4.2. Primitive Types and Values; 4.2.1. Integral Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.1): 값이 UTF-16 코드 단위를 나타내는 16비트 부호 없는 정수인 Java의 정수 계열 기본 자료형이다. 값의 범위는 '\u0000'부터 '\uffff'까지, 곧 0부터 65535까지다.
12. 4.2. Primitive Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2): 값이 32비트 IEEE 754 binary32 부동소수점 수와 정확히 대응하는 Java의 부동소수점 기본 자료형이다.
13. 4.2. Primitive Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2): 값이 64비트 IEEE 754 binary64 부동소수점 수와 정확히 대응하는 Java의 부동소수점 기본 자료형이다.
14. 3.10.1. Integer Literals(https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.1): 앞에 ASCII 문자 0x나 0X를 두고 그 뒤에 밑줄을 끼울 수 있는 ASCII 16진 숫자를 하나 이상 이어 쓴, 정수 리터럴의 숫자 표기다. 양의 정수, 0, 음의 정수를 나타낼 수 있다.
15. 8.3. Field Declarations(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.3): 필드 선언으로 도입되는 클래스의 변수다.
16. 8.8. Constructor Declarations(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.8): 클래스의 인스턴스인 객체를 만드는 데 쓰이는 Java의 구성 요소다.
17. 4.3.1. Objects(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3.1): 객체(클래스 인스턴스나 배열)를 가리키는 포인터와, 어떤 객체도 가리키지 않는 특별한 null 참조로 이루어진 Java의 값이다.
18. 4.3.1. Objects(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.3.1): 어떤 객체도 가리키지 않는 특별한 참조 값이다.
19. 4.12.4. final Variables(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12.4): final로 선언되어 한 번만 값을 대입받을 수 있는 변수다.
20. 4.12.5. Initial Values of Variables(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12.5): 클래스 변수, 인스턴스 변수, 배열 원소가 만들어질 때 초기화되는 값이다.
21. 9.4. Method Declarations(https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.4): 인터페이스 안에 default 수식어로 선언한 인스턴스 메서드다. 본문은 늘 블록이며, 그 인터페이스를 구현하면서 이 메서드를 오버라이딩하지 않는 클래스에 기본 구현을 준다.
22. Chapter 9. Interfaces(https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9): 인터페이스 선언으로 정의되어 하나 이상의 클래스가 구현할 수 있는 Java의 자료형이다. 서로 관계없는 클래스들에 공통 상위 자료형을 주거나, 관련 클래스들이 공통 추상 상위 클래스를 공유하지 않아도 되게 하는 데 쓴다.
23. 8.1.5. Superinterfaces(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.5): 선언하는 클래스의 직접 상위 인터페이스 자료형을 지정하는, 클래스 선언의 선택적 절이다.
24. 6.6.1. Determining Accessibility(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1): 멤버나 생성자에 대한 접근을 그것을 선언한 클래스나 인터페이스가 속한 패키지 안에서만 허용하는 Java의 접근 수준이다. 클래스 멤버나 생성자에 접근 수식어를 붙이지 않으면 이 수준이 된다.
25. 6.6.1. Determining Accessibility(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1): public으로 선언한 멤버나 생성자에 접근을 허용하는 Java의 접근 수준이다. 접근 제어자가 없는 인터페이스 멤버는 모두 암묵적으로 public이다.
26. 6.6.1. Determining Accessibility(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1): protected로 선언한 멤버나 생성자에 대해, 그것을 선언한 클래스가 속한 패키지 안에서의 접근과 §6.6.2가 정한 접근만 허용하는 Java의 접근 수준이다.
27. 6.6.1. Determining Accessibility(https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6.1): private으로 선언한 멤버나 생성자에 대해, 그 선언을 둘러싼 최상위 클래스나 인터페이스의 본문 안에서의 접근만 허용하는 Java의 접근 수준이다.
28. Chapter 10. Arrays(https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html#jls-10): 이름 없는 변수(원소) 여러 개를 담고, 그 변수들을 음이 아닌 정수 인덱스를 쓰는 배열 접근식으로 가리키는, 동적으로 만들어지는 Java의 객체다.
29. Chapter 10. Arrays(https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html#jls-10): 배열이 가진 원소의 개수다. 길이가 n이면 원소는 0부터 n - 1까지의 정수 인덱스로 가리킨다.
30. 15.12. Method Invocation Expressions(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12): 클래스 메서드나 인스턴스 메서드를 호출하는 데 쓰이는 Java의 식이다.
31. 15.9. Class Instance Creation Expressions(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.9): 클래스의 인스턴스인 새 객체를 만드는 데 쓰이는 Java의 식이다.
32. 15.16. Cast Expressions(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.16): 실행 시점에 한 수 자료형의 값을 다른 수 자료형의 비슷한 값으로 바꾸거나, 컴파일 시점에 식의 자료형이 boolean임을 확인하거나, 실행 시점에 참조 값이 지정한 참조 자료형(또는 그 목록)과 맞는 클래스의 객체나 기본 자료형 값을 담은 객체를 가리키는지 검사하는 Java의 식이다.
33. 8.4.9. Overloading(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.9): 한 클래스의 두 메서드(같은 클래스에 선언했든, 상속했든, 하나는 선언하고 하나는 상속했든)가 이름은 같지만 시그니처가 오버라이드 동등(override-equivalent)하지 않은 상태다. 이때 그 메서드 이름이 오버로딩되었다고 한다.
34. 8.4.8.1. Overriding (by Instance Methods)(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.8.1): 클래스 C에 선언되었거나 C가 상속한 인스턴스 메서드가, C의 상위 클래스 A에 선언되었으나 C가 상속하지 않은 메서드에 대해, 자기 시그니처가 그 메서드 시그니처의 부분 시그니처이고 그 메서드가 public이거나 protected이거나 패키지 접근 조건(§8.4.8.1)을 채울 때 C에서 그 메서드를 재정의하는 관계다.
35. 15.19. Shift Operators(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.19): <<(왼쪽 시프트), >>(부호 있는 오른쪽 시프트), >>>(부호 없는 오른쪽 시프트)를 함께 이르는 Java의 연산자다. 왼쪽 피연산자는 옮길 값이고, 오른쪽 피연산자는 옮길 거리다.
36. 15.17.3. Remainder Operator %(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.17.3): 두 피연산자 사이의 암묵적 나눗셈에서 나온 나머지를 내는 Java의 이항 연산자 %다. 왼쪽 피연산자가 피제수, 오른쪽 피연산자가 제수다.
37. 9.7. Annotations(https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.7): 프로그램 요소에 정보를 연결하되 실행 시점에는 효과가 없는 표지다.
38. Chapter 5. Conversions and Contexts(https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html#jls-5): 자료형 S의 식을 컴파일 시점에 자료형 T인 것처럼 다룰 수 있게 하는 Java의 변환이다. 경우에 따라 실행 시점에 변환이 타당한지 검사하거나, 식의 실행 시점 값을 새 자료형 T에 맞는 형태로 옮기는 동작이 따른다.
39. 8.1.1.2 final Classes; 8.4.3.3 final Methods; 4.12.4 final Variables(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.1.2): 클래스, 메서드, 변수의 선언에 붙이는 Java 수식어로, 클래스에는 정의가 완성되어 하위 클래스가 필요 없을 때 붙이고, 메서드에 붙이면 하위 클래스가 재정의하거나 숨기지 못하며, 변수에 붙이면 한 번만 대입받는다.
40. 8.1.1.2 final Classes(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.1.2): 정의가 완성되었고 하위 클래스가 필요 없을 때 final로 선언한 클래스다.
41. 8.4.3.3 final Methods(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.3.3): 하위 클래스가 재정의하거나 숨기지 못하게 final로 선언한 메서드다.
42. 14. Blocks, Statements, and Patterns(장 머리말)(https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html): Java 프로그램의 실행 순서를 제어하는 프로그램 요소로, 효과를 위해 실행되며 값을 갖지 않는다. 다른 문을 하위 문으로 품을 수 있다.
43. 4.12. Variables(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12): 기본 자료형이나 참조 자료형인 컴파일 시점 자료형이 딸린 저장 위치로, 그 값은 대입이나 전위·후위 ++, -- 연산자로 바뀐다.
44. 4.1. The Kinds of Types and Values(https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.1): 변수에 저장되고, 인자로 넘겨지고, 메서드가 돌려주고, 연산 대상이 되는 Java의 데이터 값으로, 기본 값과 참조 값 두 종류가 있다.
45. 15.1. Evaluation, Denotation, and Result(https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.1): Java 프로그램 안에서 평가(실행)되는 요소로, 평가 결과는 변수, 값, 없음(void) 셋 가운데 하나를 나타낸다.
46. 8.1. Class Declarations(https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1): 클래스를 지정하는 Java 선언으로, 일반 클래스 선언, enum 선언, 레코드 선언 세 종류가 있다.
47. 3.10. Literals; 3.10.1. Integer Literals(https://docs.oracle.com/javase/specs/jls/se21/html/jls-3.html#jls-3.10.1): 기본 자료형 값의 소스 코드 표현인 Java 리터럴 가운데, 10진, 16진, 8진, 2진으로 적을 수 있는 정수의 리터럴이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[반복문(Java)]], [[반복문(Java)]], [[반복문(Java)]], [[반복문(Java)]], [[break 문(Java)]], [[switch 문(Java)]], [[기본 자료형(Java)]], [[기본 자료형(Java)]], [[기본 자료형(Java)]], [[기본 자료형(Java)]], [[기본 자료형(Java)]], [[기본 자료형(Java)]], [[기본 자료형(Java)]], [[16진 숫자 표기(Java)]], [[필드(Java)]], [[생성자(Java)]], [[참조 값(Java)]], [[null 참조(Java)]], [[final 변수(Java)]], [[기본값(Java)]], [[디폴트 메서드(Java)]], [[인터페이스(Java)]], [[implements 절(Java)]], [[접근 제어(Java)]], [[접근 제어(Java)]], [[protected 접근(Java)]], [[접근 제어(Java)]], [[배열(Java)]], [[배열(Java)]], [[메서드 호출식(Java)]], [[클래스 인스턴스 생성식(Java)]], [[캐스트 식(Java)]], [[오버로딩(Java)]], [[메서드 오버라이딩(Java)]], [[시프트 연산자(Java)]], [[나머지 연산자(Java)]], [[어노테이션(Java)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[형 변환(Java)]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[final 수식어(Java)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[문(Java)]], [[변수(Java)]], [[값(Java)]], [[식(Java)]], [[클래스 선언(Java)]], [[정수 리터럴(Java)]]
