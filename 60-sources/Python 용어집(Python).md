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
url: https://docs.python.org/3/glossary.html
creator: ["Python Software Foundation"]
claim: Python 공식 문서의 용어집은 모듈, 패키지, 가상 환경, 딕셔너리, 리스트, 함수, 메서드, 클래스, 객체, 매개변수, 이터러블, 이터레이터, 데코레이터, 콜백 같은 Python 용어의 뜻을 정한다.
checked: 2026-12-28
---
# Python 용어집(Python)

> 한 줄 요약: Python 공식 문서의 용어집. 언어와 표준 라이브러리가 쓰는 낱말의 뜻을 정한다.

## 출처
- Python Software Foundation, 「Glossary」, Python 3.15.3 문서.
- 읽은 곳: https://docs.python.org/3/glossary.html (2026-12-28. 보조 에이전트가 읽고 보고한 뒤, 쪽을 직접 받아 항목 원문을 대조했다)

## 핵심
1. module: Python 코드를 조직하는 단위가 되는 객체. 모듈은 임의의 Python 객체를 담은 이름 공간을 가지며, 가져오기(import)로 불러온다.
2. package: 하위 모듈이나 하위 패키지를 담을 수 있는 Python 모듈. 기술적으로는 `__path__` 속성을 가진 모듈이다.
3. virtual environment: 같은 시스템의 다른 Python 응용에 간섭하지 않고 배포 패키지를 설치하고 올릴 수 있게 하는, 협조적으로 격리된 실행 환경.
4. dictionary: 임의의 키를 값에 대응시키는 연관 배열. 키는 `__hash__()`와 `__eq__()` 메서드를 가진 어떤 객체든 될 수 있다.
5. list: Python의 내장 시퀀스. 이름과 달리 원소 접근이 O(1)이라 연결 리스트보다 다른 언어의 배열에 가깝다.
6. function: 호출한 쪽에 어떤 값을 돌려주는 문장들의 묶음. 0개 이상의 인자를 받아 본문 실행에 쓸 수 있다.
7. method: 클래스 본문 안에서 정의한 함수. 그 클래스 인스턴스의 속성으로 부르면 인스턴스 객체를 첫 인자(보통 self)로 받는다.
8. class: 사용자 정의 객체를 만드는 틀. 클래스 정의에는 보통 그 클래스의 인스턴스를 다루는 메서드 정의가 들어 있다.
9. object: 상태(속성이나 값)와 정해진 동작(메서드)을 가진 모든 데이터. Python에서는 모든 새 스타일 클래스의 최상위 기반 클래스이기도 하다.
10. parameter: 함수(또는 메서드) 정의 안에서 그 함수가 받을 수 있는 인자를 정하는 이름 붙은 실체.
11. iterable: 원소를 한 번에 하나씩 돌려줄 수 있는 객체. 모든 시퀀스형과 dict, 파일 객체, `__iter__()`나 시퀀스처럼 동작하는 `__getitem__()`을 가진 클래스의 객체가 여기에 든다.
12. iterator: 데이터의 흐름을 나타내는 객체. `__next__()`를 거듭 부르면 다음 원소를 차례로 돌려주고, 더 없으면 StopIteration 예외를 낸다.
13. decorator: 다른 함수를 돌려주는 함수. 보통 `@wrapper` 문법으로 함수를 바꾸는 데 쓴다. 흔한 예는 `@classmethod`와 `@staticmethod`다.
14. callback: 인자로 넘겨져 나중에 실행되는 함수.
15. standard library: 공식 Python 인터프리터 패키지에 함께 배포되는 패키지, 모듈, 확장 모듈의 모음. 정확한 구성은 플랫폼 등에 따라 다를 수 있다.
16. attribute: 객체에 딸린 값. 보통 점 표기로 이름을 써서 가리킨다. 객체 o의 속성 a는 o.a로 가리킨다.
17. docstring: 클래스, 함수, 모듈에서 첫 식으로 나오는 문자열 리터럴. 실행할 때는 무시되지만 컴파일러가 알아보고 감싸는 객체의 `__doc__` 속성에 넣는다.
18. expression: 어떤 값으로 평가될 수 있는 문법 조각. 리터럴, 이름, 속성 접근, 연산자, 함수 호출처럼 값을 돌려주는 요소들이 모인 것이다.
19. statement: 코드 블록(suite)의 한 부분. 식이거나 if, while, for 같은 키워드가 붙은 구성 가운데 하나다.
20. namespace: 변수가 저장되는 곳. Python에서는 딕셔너리로 구현하며 지역, 전역, 내장 네임스페이스와 객체 안의 중첩 네임스페이스가 있다. 이름 충돌을 막아 모듈화를 돕는다.
21. sequence: 정수 인덱스로 원소에 효율적으로 접근하는 `__getitem__()`과 길이를 돌려주는 `__len__()`을 갖춘 이터러블. 내장 시퀀스형에는 list, str, tuple, bytes가 있다.
22. special method: 덧셈 같은 연산을 할 때 Python이 암묵적으로 부르는 메서드. 이름이 밑줄 두 개로 시작하고 끝난다.
23. bytecode(https://docs.python.org/3/glossary.html#term-bytecode): Python 소스 코드를 컴파일한 결과로, CPython 인터프리터 안에서 Python 프로그램을 나타내는 내부 표현이다.
24. parameter (var-positional)(https://docs.python.org/3/glossary.html#term-parameter): 다른 매개변수가 받는 위치 인자에 더해 임의 개수의 위치 인자를 받을 수 있음을 정하는 매개변수로, 이름 앞에 *를 붙여 정의한다.
25. type(https://docs.python.org/3/glossary.html#term-type): Python 객체가 어떤 종류의 객체인지를 정하는 것으로, 모든 객체는 형을 가진다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[모듈(Python)]], [[패키지(Python)]], [[가상 환경]], [[딕셔너리]], [[리스트(Python)]], [[함수]], [[메서드]], [[클래스]], [[객체]], [[매개변수]], [[이터러블]], [[이터레이터]], [[데코레이터]], [[콜백]], [[표준 라이브러리]], [[속성(Python)]], [[문서 문자열]], [[식]], [[구문]], [[네임스페이스]], [[시퀀스]], [[특별 메서드]]
- vault#36 2차에서 정의 근거로 더 쓴 개념 노트: [[바이트코드(Python)]], [[가변 위치 매개변수(Python)]], [[자료형(Python)]]
