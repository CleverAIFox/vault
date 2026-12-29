---
type: source
created: 2026-12-29
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://peps.python.org/pep-3147/
creator: ["Barry Warsaw"]
claim: Python 3.2부터 가져오기 장치는 바이트코드 캐시 파일을 패키지 폴더마다 있는 __pycache__ 폴더에 판 표시가 붙은 이름으로 쓴다.
checked: 2026-12-29
---
# PYC 저장소 폴더(PEP 3147)

> 한 줄 요약: CPython이 소스 옆에 쓰던 .pyc 바이트코드 캐시를 패키지마다 `__pycache__/` 폴더에 `이름.cpython-32.pyc` 꼴로 쓰게 바꾼 Python 개선 제안(Final)이다.

## 출처
- 저자·기관: Barry Warsaw. Status: Final, Type: Standards Track, Created: 16-Dec-2009, Python-Version: 3.2
- 읽은 곳: https://peps.python.org/pep-3147/ (Abstract, Background, Rationale, Proposal, Python behavior, __file__ 절), https://docs.python.org/3/reference/import.html (5.4.6 Cached bytecode invalidation, Python 3.15.3 문서) (2026-12-29 읽음)
- 종류: 공식 문서(Python 언어 변경을 정한 PEP). 더 좋은 자료: 원자료다. 현행 언어 참조(import 시스템)를 함께 읽어 캐시를 무효로 보는 방법을 더했다.

## 핵심
1. CPython은 성능을 위해 소스를 컴파일한 바이트코드를 파일 시스템에 캐시해 둔다. 그러면 모듈을 불러올 때 컴파일 단계를 건너뛰어 훨씬 빠르다(Background).
2. 바이트코드 파일은 매직 넘버와 타임스탬프 다음에 마셜한 코드 객체를 담는다. 매직 넘버나 타임스탬프가 맞지 않으면 소스를 다시 컴파일해 새 pyc를 쓴다(Background).
3. 가져오기 장치는 Python 패키지 폴더마다 하나 있는 `__pycache__` 폴더에 바이트코드 캐시 파일을 쓰고 찾는다. 파일 이름에는 컴파일한 Python 판을 가르는 태그가 붙는다. 예: foo.cpython-32.pyc(Proposal).
4. 소스를 처음 가져올 때 `__pycache__`가 없으면 만든다. 폴더나 pyc를 만들지 못해도 가져오기는 성공한다(Proposal).
5. 소스 py가 없으면 `__pycache__` 안의 pyc는 무시한다. 소스가 없는 배포를 위해 소스 자리에 놓인 pyc만 가져온다(Proposal).
6. $PYTHONDONTWRITEBYTECODE를 설정하거나 -B를 주거나 소스가 읽기 전용 파일 시스템에 있으면 pyc를 쓰지 않는다. 이때 __cached__는 쓰였을 자리를 가리킨다(__file__ 절).
7. 현행 언어 참조: pyc를 불러오기 전에 캐시가 소스와 맞는지 본다. 기본으로 소스의 마지막 수정 시각과 크기를 캐시 파일에 적어 두고 실행 때 견준다(5.4.6).

## 어디에 쓸까
- vault#239 자료 노트. 실패 기록 「파이썬 캐시 파일(.pyc)이 공개 저장소에 올라감(ptah#58)」에서 `__pycache__/`가 소스를 가져오기만 해도 저절로 생기는 파생물이라는 근거.
