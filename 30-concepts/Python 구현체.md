---
type: concept
created: 2026-12-29
area: ["construction"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["Python implementation", "구현체(Python)"]
en_label: "Python implementation"
definition: "언어 레퍼런스가 기술하는 Python 언어를 실제로 구현한 것이다. 구현체마다 여러 내장 모듈과 표준 모듈을 갖추며, 같은 언어라도 구현체마다 다르게 동작할 수 있다."
scope_note: "CPython(C로 작성한 원래 구현), Jython(Java로 구현), PyPy, IronPython 등이 1.1절에 사례로 나온다. CPython이 가장 널리 쓰인다."
no_broader: "자료가 구현체를 프로그램이나 소프트웨어라고 부르지 않고 「implementation」으로만 적어, 근거 있는 상위 개념이 없다."
related: ["[[프로그래밍 언어]]"]
derives_from: ["[[Python 언어 레퍼런스(Python)]]"]
---
# Python 구현체

> 한 줄 요약: Python 언어를 실제로 돌아가게 만든 구현이다.

## 정의
- 언어 레퍼런스가 기술하는 Python 언어를 실제로 구현한 것이다. 구현체마다 여러 내장 모듈과 표준 모듈을 갖추며, 같은 언어라도 구현체마다 다르게 동작할 수 있다. [[Python 언어 레퍼런스(Python)]]의 「1. Introduction; 1.1 Alternate Implementations」 설명에서 정리함(https://docs.python.org/3/reference/introduction.html#alternate-implementations).

## 관계
- 상위 없음: 자료가 구현체를 프로그램이나 소프트웨어라고 부르지 않고 「implementation」으로만 적어, 근거 있는 상위 개념이 없다.
- 관련: [[프로그래밍 언어]]. 자료: 레퍼런스 1장이 자신이 기술하는 대상을 Python 프로그래밍 언어라 하고, 구현체를 그 언어의 구현이라 부른다.

## 헷갈리는 것·비교
- CPython(C로 작성한 원래 구현), Jython(Java로 구현), PyPy, IronPython 등이 1.1절에 사례로 나온다. CPython이 가장 널리 쓰인다.
- Python 언어 자체(레퍼런스가 정한 규칙)와 구현체는 다르다. 레퍼런스는 구현 세부를 「implementation notes」로만 짧게 적는다.

## 키워드 출처
- vault#36 5단계, 미룬 키워드 교안 키워드 `python-implementation`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
