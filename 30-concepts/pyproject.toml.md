---
type: concept
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
en_label: pyproject.toml
definition: 도구에 매이지 않는 프로젝트 명세 파일. PEP 518에서 정의했다.
broader_generic: ["[[파일]]"]
related: ["[[빌드 백엔드]]"]
derives_from: ["[[Python 패키징 용어집(PyPA)]]"]
---
# pyproject.toml

> 한 줄 요약: Python 프로젝트의 설정과 메타데이터를 적는 파일이다.

## 정의
- 도구에 매이지 않는 프로젝트 명세 파일. PEP 518에서 정의했다. [[Python 패키징 용어집(PyPA)]]의 「pyproject.toml」 항목을 우리말로 옮겼다.

## 관계
- 관련: [[빌드 백엔드]]. 정의 견줌: 프로젝트 명세 파일에 빌드 백엔드를 적는다. PyPA 용어집의 정의 문장은 이 관계를 직접 말하지 않는다
- 하위(부분): [[선택 의존성(pyproject.toml)]]. 자료: 명세가 optional-dependencies를 pyproject.toml의 [project] 표에 쓸 수 있는 키 목록에 넣는다.
- 상위(종류): [[파일]]. 정의 견줌: 정의의 상위어가 「프로젝트 명세 파일」이다.

## 키워드 출처
- vault#36 교안 키워드 `pyproject-toml`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
