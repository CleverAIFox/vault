---
type: source
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.python.org/3/reference/
creator: ["Python Software Foundation"]
claim: "Python 언어의 문법과 핵심 의미(어휘 분석, 데이터 모델, 실행 모델, 문장)를 정한다."
checked: 2026-12-28
---
# Python 언어 레퍼런스(Python)

> 한 줄 요약: Python 언어의 문법과 핵심 의미(어휘 분석, 데이터 모델, 실행 모델, 문장)를 정한다.

## 출처
- Python 3.15.3 documentation, The Python Language Reference
- 읽은 곳: https://docs.python.org/3/reference/lexical_analysis.html, https://docs.python.org/3/reference/datamodel.html, https://docs.python.org/3/reference/executionmodel.html, https://docs.python.org/3/reference/simple_stmts.html, https://docs.python.org/3/reference/introduction.html (2026-12-28)

## 핵심
1. 3.2.4.1. numbers.Integral — Integers (int)(https://docs.python.org/3/reference/datamodel.html#numbers-integral): 수학의 정수 집합(양수와 음수)의 원소를 나타내는 Python 수치형으로, 쓸 수 있는 (가상) 메모리 말고는 범위 제한이 없다.
2. 4.3. Exceptions(https://docs.python.org/3/reference/executionmodel.html#exceptions): 오류나 그 밖의 예외적 조건을 처리하려고 코드 블록의 정상 제어 흐름에서 빠져나오는 수단이다. 예외는 오류가 발견된 곳에서 발생하며, 둘러싼 코드 블록이나 그 블록을 직접 또는 간접으로 부른 코드 블록이 처리할 수 있다.
3. 3.2.4.3. numbers.Complex (complex)(https://docs.python.org/3/reference/datamodel.html#numbers-complex-complex): 복소수를 기계 수준 배정밀도 부동소수점 수 한 쌍으로 나타내는 Python 수치형이다. 복소수 z의 실수부와 허수부는 읽기 전용 속성 z.real과 z.imag로 얻는다.
4. 2.3. Names (identifiers and keywords)(https://docs.python.org/3/reference/lexical_analysis.html#identifiers): NAME 토큰 가운데 키워드가 아닌 것이다.
5. 2.4. Literals(https://docs.python.org/3/reference/lexical_analysis.html#literals): 일부 내장 형의 상수 값을 적는 표기다. 어휘 분석 관점에서 Python에는 문자열, 바이트, 수 리터럴이 있다.
6. 2.3.1. Keywords(https://docs.python.org/3/reference/lexical_analysis.html#keywords): 언어의 예약어로 쓰여 보통의 식별자로 쓸 수 없는 이름이다.
7. 7.6. The return statement(https://docs.python.org/3/reference/simple_stmts.html#the-return-statement): return 문이 현재 함수 호출을 떠날 때 남기는 값으로, 식 목록이 있으면 그 평가 결과이고 없으면 None이다.
8. 2.1.3. Comments(https://docs.python.org/3/reference/lexical_analysis.html#comments): 문자열 리터럴에 속하지 않은 해시 문자(#)로 시작해 물리적 줄 끝에서 끝나는, 문법이 무시하는 글이다.
9. 3.3.1. Basic customization: object.__del__(https://docs.python.org/3/reference/datamodel.html#object.__del__): 인스턴스가 곧 파괴되려 할 때 불리는 메서드로, 파이널라이저라고도 하고 (부정확하게) 소멸자라고도 한다.
10. 1. Introduction; 1.1 Alternate Implementations(https://docs.python.org/3/reference/introduction.html#alternate-implementations): 언어 레퍼런스가 기술하는 Python 언어를 실제로 구현한 것이다. 구현체마다 여러 내장 모듈과 표준 모듈을 갖추며, 같은 언어라도 구현체마다 다르게 동작할 수 있다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[정수(Python)]], [[예외(Python)]], [[복소수(Python)]], [[식별자(Python)]], [[리터럴(Python)]], [[키워드(Python)]], [[반환값(Python)]], [[주석(Python)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[__del__(Python)]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[Python 구현체]]
