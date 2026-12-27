---
type: source
created: 2026-12-25
area: [construction, quality]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://eslint.org/docs/latest/use/suppressions
creator: ["ESLint"]
claim: 위반이 많은 코드베이스에서 규칙을 error로 켜되, 지금 있는 위반은 억제 파일에 기록해 두고 새 코드의 위반만 막을 수 있다.
checked: 2026-12-26
---
# ESLint 일괄 억제(ESLint)

> 한 줄 요약: 옛 위반은 파일에 적어 두고 새 위반만 막는 ESLint 기능이다.

## 출처
- 기관: ESLint(OpenJS Foundation)
- 원제: Bulk Suppressions
- 기능이 들어온 판: v9.24.0(2025-04-04). 이 문서에는 판이 없고, 릴리스 글(https://eslint.org/blog/2025/04/eslint-v9.24.0-released/)의 "This release introduces the bulk suppressions feature."로 확인했다(2026-12-26).

## 핵심
1. 위반이 많고 자동으로 못 고치는 규칙도 error로 켜고 새 코드에만 강제할 수 있다.
2. 옛 위반은 저장소 맨 위 `eslint-suppressions.json`에 파일과 규칙별로 기록하고 커밋한다.
3. 억제는 error 규칙에만 걸린다. warn 규칙은 억제하지 않는다.

## 절별 요약
- 만들기: 규칙을 error로 켜고 `eslint --fix --suppress-all`을 돌린다. `--fix`를 함께 쓰는 까닭은 자동으로 고칠 수 있는 것을 억제하지 않고 고치기 위해서다.
- 특정 규칙만 억제하려면 `--suppress-rule <이름>`을 쓴다. 여러 번 줄 수 있다.
- 억제한 위반을 고치면 쓰지 않는 억제가 남았다며 0이 아닌 코드로 끝난다. 남은 억제는 `--prune-suppressions`로 지운다.
- 억제 파일 위치를 `--suppressions-location`으로 바꾸면 매번 같은 값을 줘야 한다.

## 내 생각
- vault의 노트 규칙 판 1도 옛 노트는 그대로 두고 새로 쓰거나 고친 노트에만 적용했다.

## 어디에 쓸까
- [[비소급]]
