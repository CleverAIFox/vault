---
type: source
created: 2026-12-28
area: ["construction", "math"]
subject: ["ccs/mathematics-of-computing", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://docs.python.org/3/library/
creator: ["Python Software Foundation"]
claim: "Python 표준 라이브러리의 내장 함수, 내장 형, 상수, 모듈의 동작을 정한다."
checked: 2026-12-28
---
# Python 표준 라이브러리 문서(Python)

> 한 줄 요약: Python 표준 라이브러리의 내장 함수, 내장 형, 상수, 모듈의 동작을 정한다.

## 출처
- Python 3.15.3 documentation, The Python Standard Library
- 읽은 곳: https://docs.python.org/3/library/functions.html, https://docs.python.org/3/library/stdtypes.html, https://docs.python.org/3/library/constants.html, https://docs.python.org/3/library/statistics.html, https://docs.python.org/3/library/datetime.html, https://docs.python.org/3/library/math.html, https://docs.python.org/3/library/sys.html, https://docs.python.org/3/library/csv.html, https://docs.python.org/3/library/collections.html, https://docs.python.org/3/library/__main__.html (2026-12-28)

## 핵심
1. Built-in functions(https://docs.python.org/3/library/functions.html#built-in-functions): Python 인터프리터에 내장되어 언제나 쓸 수 있는 함수다.
2. Text Sequence Type — str(https://docs.python.org/3/library/stdtypes.html#textseq): Python에서 텍스트 데이터를 다루는 str 객체로, 유니코드 코드 포인트의 불변 시퀀스다.
3. Built-in Constants: None(https://docs.python.org/3/library/constants.html#None): 함수에 기본 인자가 넘겨지지 않은 경우처럼 값이 없음을 나타내는 데 흔히 쓰는 객체로, NoneType 형의 유일한 인스턴스다. None에 대입하는 것은 허용되지 않으며 SyntaxError를 낸다.
4. Set Types — set, frozenset(https://docs.python.org/3/library/stdtypes.html#types-set): 서로 다른 해시 가능 객체들을 순서 없이 모은 객체다. 소속 검사, 시퀀스의 중복 제거, 교집합·합집합·차집합·대칭차집합 계산에 흔히 쓴다.
5. Tuples(https://docs.python.org/3/library/stdtypes.html#typesseq-tuple): 불변 시퀀스로, 보통 성질이 서로 다른 데이터의 모음을 담는 데 쓴다. 집합이나 딕셔너리에 넣을 수 있어야 하는 경우처럼 같은 성질 데이터의 불변 시퀀스가 필요할 때도 쓴다.
6. sys — System-specific parameters and functions(https://docs.python.org/3/library/sys.html#module-sys): 인터프리터가 쓰거나 관리하는 변수와 인터프리터와 긴밀히 상호작용하는 함수에 접근하게 하는 Python 모듈이다. 언제나 쓸 수 있다.
7. Ranges(https://docs.python.org/3/library/stdtypes.html#typesseq-range): 수의 불변 시퀀스를 나타내는 형으로, for 반복문에서 정해진 횟수만큼 반복할 때 흔히 쓴다.
8. Built-in functions: enumerate()(https://docs.python.org/3/library/functions.html#enumerate): 이터러블을 받아, 개수(기본으로 0부터 셈)와 이터러블에서 얻은 값을 담은 튜플을 차례로 돌려주는 enumerate 객체를 돌려주는 내장 함수다.
9. Built-in functions: zip()(https://docs.python.org/3/library/functions.html#zip): 여러 이터러블을 나란히 돌며, i번째 튜플이 각 인자 이터러블의 i번째 원소를 담는 튜플의 이터레이터를 돌려주는 내장 함수다.
10. math — Mathematical functions(https://docs.python.org/3/library/math.html#module-math): C 표준이 정한 것을 포함해 흔히 쓰는 수학 함수와 상수에 접근하게 하는 Python 모듈이다.
11. datetime — Basic date and time types(https://docs.python.org/3/library/datetime.html#module-datetime): 날짜와 시간을 다루는 클래스를 주는 Python 모듈이다.
12. collections — Counter objects(https://docs.python.org/3/library/collections.html#collections.Counter): 해시 가능 객체를 세는 dict의 하위 클래스로, 원소를 딕셔너리 키로, 그 개수를 딕셔너리 값으로 저장하는 컬렉션이다.
13. __main__ — __name__ == '__main__'(https://docs.python.org/3/library/__main__.html#name-equals-main): 모듈이 자기 __name__을 검사해 최상위 코드 환경에서 실행되는지 알아내고, import 문으로 초기화되지 않았을 때만 코드를 실행하게 하는 관용구다.
14. Boolean Type - bool(https://docs.python.org/3/library/stdtypes.html#boolean-type-bool): 진릿값을 나타내는 형으로, 상수 인스턴스 True와 False 두 개만 가진다.
15. timedelta objects(https://docs.python.org/3/library/datetime.html#timedelta-objects): 두 datetime 또는 date 인스턴스의 차이인 기간을 나타내는 객체다.
16. statistics.mode()(https://docs.python.org/3/library/statistics.html#statistics.mode): 이산 또는 명목 데이터에서 가장 흔한 데이터 값으로, 가장 전형적인 값이며 중심 위치의 척도다.
17. statistics.median()(https://docs.python.org/3/library/statistics.html#statistics.median): 수치 데이터의 가운데 값으로, 이상값의 영향을 덜 받는 중심 위치의 척도다. 데이터 개수가 홀수이면 가운데 값이고, 짝수이면 가운데 두 값의 평균이다.
18. statistics.mean()(https://docs.python.org/3/library/statistics.html#statistics.mean): 데이터의 합을 데이터 개수로 나눈 값으로, 데이터의 중심 위치의 척도다.
19. statistics.variance()(https://docs.python.org/3/library/statistics.html#statistics.variance): 평균에 대한 2차 적률로, 데이터의 변동성(퍼짐)의 척도다. 분산이 크면 데이터가 넓게 퍼져 있고, 작으면 평균 가까이 모여 있다.
20. Built-in functions: property(https://docs.python.org/3/library/functions.html#property): 속성 값을 얻는 함수(fget), 설정하는 함수(fset), 지우는 함수(fdel)로 관리되는 속성이다.
21. pickle — Python object serialization (Warning; Security considerations)(https://docs.python.org/3/library/pickle.html#pickle-security): 악의적으로 만든 pickle 데이터를 언피클링(역직렬화)하면 임의 코드가 실행될 수 있다는, pickle 모듈의 안전하지 않은 점이다. 그래서 믿는 데이터만 언피클링해야 한다.
22. decimal — Decimal fixed-point and floating-point arithmetic(https://docs.python.org/3/library/decimal.html#module-decimal): 빠르고 정확하게 반올림되는 10진 부동소수점 산술을 지원하는 Python 모듈이다.
23. Built-in Types, String Methods(str.format 포함)(https://docs.python.org/3/library/stdtypes.html#string-methods): Python 문자열 서식 연산으로, 두 갈래가 있다. str.format()은 문자열 안의 치환 필드(중괄호로 둘러싼 자리)를 대응하는 인자의 문자열 값으로 바꾼 사본을 돌려주며 융통성이 크다. C printf 방식은 다룰 수 있는 형이 좁고 바르게 쓰기 조금 더 어렵지만 흔히 더 빠르다.
24. collections.abc — Abstract Base Classes for Containers, class collections.abc.Collection(https://docs.python.org/3/library/collections.abc.html#collections.abc.Collection): 크기를 알 수 있고 반복할 수 있는 컨테이너 클래스를 위한 추상 기반 클래스(ABC)다.
25. pickle — Python object serialization(https://docs.python.org/3/library/pickle.html): Python 객체 구조를 직렬화하고 역직렬화하는 이진 프로토콜을 구현한 Python 모듈이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[내장 함수(Python)]], [[문자열(Python)]], [[None(Python)]], [[집합(Python)]], [[튜플(Python)]], [[sys 모듈]], [[range(Python)]], [[enumerate(Python)]], [[zip(Python)]], [[math 모듈]], [[datetime 모듈]], [[Counter(Python)]], [[__main__ 검사(Python)]], [[불리언(Python)]], [[timedelta(Python)]], [[최빈값]], [[중앙값]], [[산술 평균]], [[분산(통계)]], [[프로퍼티(Python)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[pickle 역직렬화 코드 실행(Python)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[decimal 모듈]]
- vault#36 5단계, 미룬 키워드에서 정의 근거로 더 쓴 개념 노트: [[문자열 포맷팅(Python)]], [[Collection(Python)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[pickle 모듈(Python)]]
