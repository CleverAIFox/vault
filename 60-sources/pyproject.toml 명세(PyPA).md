---
type: source
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://packaging.python.org/en/latest/specifications/pyproject-toml/
creator: ["Python Packaging Authority"]
claim: "pyproject.toml 파일의 [build-system]과 [project] 표 등의 형식을 규정하는 Python 패키징 명세다."
checked: 2026-12-28
---
# pyproject.toml 명세(PyPA)

> 한 줄 요약: pyproject.toml 파일의 [build-system]과 [project] 표 등의 형식을 규정하는 Python 패키징 명세다.

## 출처
- PyPA 명세 latest(2026-12-28 열람)
- 읽은 곳: 같은 주소 (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. optional-dependencies(https://packaging.python.org/en/latest/specifications/pyproject-toml/#optional-dependencies): 각 키가 추가 기능(extra) 하나를 지정하고, 값은 dependencies 배열과 같은 형식(유효한 의존성 지정자)의 문자열 배열인 표(table)다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[선택 의존성(pyproject.toml)]]
