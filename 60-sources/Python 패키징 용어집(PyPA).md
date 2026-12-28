---
type: source
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://packaging.python.org/en/latest/glossary/
creator: ["Python Packaging Authority"]
claim: Python 패키징 사용자 안내서의 용어집은 배포 패키지와 가져오기 패키지를 가르고, 빌드 백엔드와 pyproject.toml의 뜻을 정한다.
checked: 2026-12-28
---
# Python 패키징 용어집(PyPA)

> 한 줄 요약: PyPA가 펴내는 Python Packaging User Guide의 용어집.

## 출처
- Python Packaging Authority, Python Packaging User Guide, 「Glossary」.
- 읽은 곳: https://packaging.python.org/en/latest/glossary/ (2026-12-28, 보조 에이전트가 읽고 보고)

## 핵심
1. Distribution Package: Python 패키지, 모듈, 그 밖의 자원 파일을 담은, 판 번호가 붙은 압축 파일. 사용자가 내려받아 설치하는 대상이다.
2. Build Backend: 소스 트리를 받아 소스 배포본이나 빌드된 배포본을 만드는 라이브러리. 빌드 프런트엔드가 빌드를 맡기며, 모든 백엔드는 표준 인터페이스를 낸다.
3. pyproject.toml: 도구에 매이지 않는 프로젝트 명세 파일. PEP 518에서 정의했다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[배포 패키지]], [[빌드 백엔드]], [[pyproject.toml]]
