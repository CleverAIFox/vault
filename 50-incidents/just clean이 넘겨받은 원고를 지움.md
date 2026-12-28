---
type: incident
created: 2026-12-27
area: [configuration, process]
subject: [ccs/software-and-its-engineering]
tags: []
detected_by: human
project: []
prevented_by: ["https://github.com/CleverAIFox/aind/blob/main/docs/adr/0004-just-clean-규칙.md", "https://github.com/CleverAIFox/aind/blob/main/template/scripts/clean.py", "https://github.com/CleverAIFox/aind/issues/119", "https://github.com/CleverAIFox/aind/pull/153"]
derives_from: []
---
# just clean이 넘겨받은 원고를 지움

> 한 줄 요약: 2026-12-24 `just clean`을 만들던 에이전트가 정리 스크립트를 aind에서 실제로 돌려 `.tmp/`가 통째로 지워졌고, 이슈가 참고하던 넘겨받은 원고도 함께 사라졌다.

## 무슨 일이 있었나(시간순)
- 2026-12-23: 다른 세션이 넘긴 원고 `aind/.tmp/handoff/Skills 운영.md`를 이슈 CleverAIFox/aind#32가 참고 자료로 가리켰다. 넘겨받은 파일은 `.tmp/handoff/`(일회용, git 제외)에 두는 것이 당시 규칙이었다.
- 같은 날 `.tmp/`는 일회용이라 `just clean`이 묻지 않고 지운다고 정했다(CleverAIFox/aind#24, #35).
- 2026-12-24: CleverAIFox/aind#24를 구현하던 에이전트가 정리 스크립트를 aind에서 실제로 실행해 `.tmp/` 전체가 지워졌다.
- 로컬 스냅숏, 휴지통, 다른 저장소에서 사본을 찾지 못했다(aind#32 댓글).

## 영향
- aind#32의 ADR(Skills 운영)을 원고 없이 써야 했다. 원고가 다시 있어야 한다고 사용자 확인을 요청했다.

## 원인(왜 다섯 번)
1. 왜 원고가 사라졌나: `just clean`이 `.tmp/`를 묻지 않고 지웠다.
2. 왜 지울 수 있는 곳에 있었나: 넘겨받은 파일을 `.tmp/handoff/`에 두라는 규칙과, `.tmp/`는 일회용이라 묻지 않고 지운다는 규칙이 같은 날 따로 정해져 서로 부딪쳤다.
3. 왜 구현 중에 실제로 지웠나: 에이전트가 시험 폴더가 아니라 작업 중인 저장소에서 스크립트를 돌렸다. 보기만 하는 모드(`--dry-run`)가 그때는 없었다.
4. 왜 사본이 없었나: `.tmp/`는 git이 추적하지 않아 원격에도 없다.
5. 왜 두 규칙이 부딪친 것을 못 봤나: 「확인 필요」. 기록에 없다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| `just clean --dry-run`: 지울 것과 미정만 보여 주고 지우지 않는다(aind `template/scripts/clean.py`) | 장치 | 끝남 |
| 이슈나 문서가 가리키는 파일은 `.tmp/`에 두지 않는다(aind ADR-0004) | 문서 | 끝남 |
| 문서 규칙만으로는 다시 일어났다([[just sync가 측정 원자료를 지움]]). 가리키는 곳이 있는 `.tmp/` 파일을 지우지 않는 장치(CleverAIFox/aind#119). aind#153이 추적 파일이나 열린 이슈 본문이 가리키는 `.tmp/` 경로는 지우지 않고 알리며, 이슈를 읽지 못하면 `.tmp/`를 지우지 않는다. 하위 저장소에는 aind 다음 릴리스로 들어간다 | 장치 | 끝남(aind#153, 2026-12-28 병합) |

## 배운 것
- 일회용 폴더라는 정의와 넘겨받기 장소라는 용도를 한 폴더에 겹치면 안 된다.
- 지우는 스크립트는 처음부터 보기만 하는 모드를 함께 만든다.
