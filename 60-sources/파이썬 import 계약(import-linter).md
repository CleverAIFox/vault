---
type: source
created: 2026-12-26
area: [architecture, testing]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://github.com/import-linter/import-linter/tree/main/docs/contract_types
creator: [import-linter]
claim: import-linter의 layers 계약은 위 계층이 아래 계층을 import할 수 있지만 거꾸로는 못 하게 하고, forbidden 계약은 한 모듈 집합이 다른 모듈 집합을 import하지 못하게 한다. 둘 다 기본값으로 간접 import까지 검사한다.
checked: 2026-12-26
---
# 파이썬 import 계약(import-linter)

> 한 줄 요약: 파이썬 패키지 사이 import 방향을 계약으로 적고 검사하는 도구의 계약 유형 문서다. 계층(layers)과 금지(forbidden)를 읽었다.

## 출처
- 저자·기관: import-linter 프로젝트(저장소 import-linter/import-linter, 처음 주소 seddonym/import-linter에서 옮겨 감)
- 판: main 가지의 문서(마지막 커밋 93f7825752, 2026-12-22). PyPI 최신판은 2.18이다. 읽은 문서가 2.18 판과 같은지는 확인하지 않았다.
- 읽은 곳: GitHub 저장소의 문서 원본(2026-12-26). readthedocs는 이슈에 403으로 적혀 있어 쓰지 않았다.
  - https://github.com/import-linter/import-linter/blob/main/docs/contract_types/layers.md
  - https://github.com/import-linter/import-linter/blob/main/docs/contract_types/forbidden.md
- 읽은 범위: layers.md, forbidden.md 전체. 같은 폴더의 independence, acyclic_siblings, protected, private_modules 계약과 공통 옵션(index.md)은 읽지 않았다.

## 핵심
1. layers: "higher layers may depend on lower layers, but not the other way around." 계층 목록은 위에서 아래 차례로 적는다. 간접 import(다른 모듈을 거친 import 사슬)도 포함하고, 계층 안의 하위 모듈에도 적용된다(layers.md 「Understanding layers」).
2. 한 계층에 여러 형제 모듈을 둘 수 있다. 파이프(`|`)로 나누면 형제끼리 서로 import하지 못하는 독립 모듈이고, 콜론(`:`)으로 나누면 서로 import해도 된다(layers.md 「Multi-item layers」). `containers`를 쓰면 `exhaustive = true`로 모든 계층을 빠짐없이 적었는지도 검사한다(「Exhaustive contracts」).
3. forbidden: "Forbidden contracts check that one set of modules is not imported by another set of modules." 기본값으로 하위 모듈과 간접 import까지 검사하고, `allow_indirect_imports`로 간접 import를 허용할 수 있다. `include_external_packages = True`이면 `django` 같은 바깥 패키지도 금지할 수 있다(forbidden.md).

## 절별 요약
- 설정은 INI, pyproject.toml, importlinter.toml 세 꼴로 적을 수 있다.
- 목록에 적은 계층이 없으면 계약이 깨진다. 괄호로 감싸면 선택 계층이 된다(containers를 쓸 때만 쓸모 있다고 적는다).

## 내 생각
- 도구 문서다. 효과의 근거는 없다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처)의 경계 시험. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
