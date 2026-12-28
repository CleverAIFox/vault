---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["optional-dependencies"]
en_label: "optional-dependencies"
definition: "각 키가 추가 기능(extra) 하나를 지정하고, 값은 dependencies 배열과 같은 형식(유효한 의존성 지정자)의 문자열 배열인 표(table)다."
broader_partitive: ["[[pyproject.toml]]"]
derives_from: ["[[pyproject.toml 명세(PyPA)]]"]
---
# 선택 의존성(pyproject.toml)

> 한 줄 요약: extra 이름별로 추가 설치할 의존성을 적는 pyproject.toml의 표.

## 정의
- 각 키가 추가 기능(extra) 하나를 지정하고, 값은 dependencies 배열과 같은 형식(유효한 의존성 지정자)의 문자열 배열인 표(table)다. [[pyproject.toml 명세(PyPA)]]의 「optional-dependencies」 항목을 우리말로 옮겼다(https://packaging.python.org/en/latest/specifications/pyproject-toml/#optional-dependencies).

## 관계
- 상위(부분): [[pyproject.toml]]. 자료: 명세가 optional-dependencies를 pyproject.toml의 [project] 표에 쓸 수 있는 키 목록에 넣는다.

## 키워드 출처
- vault#36 교안 키워드 `optional-dependencies`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
