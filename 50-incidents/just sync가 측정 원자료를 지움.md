---
type: incident
created: 2026-12-27
area: [configuration, process]
subject: [ccs/software-and-its-engineering]
tags: []
detected_by: human
project: ["[[dotfiles]]"]
prevented_by: ["https://github.com/CleverAIFox/dotfiles/pull/35", "https://github.com/CleverAIFox/aind/issues/119", "https://github.com/CleverAIFox/aind/pull/153"]
derives_from: []
---
# just sync가 측정 원자료를 지움

> 한 줄 요약: 2026-12-27 dotfiles의 Hermes 측정 원자료를 `.tmp/hermes/`에 썼는데, `just sync`의 정리 단계가 `.tmp/`를 지워 원자료가 사라졌다. [[just clean이 넘겨받은 원고를 지움]]과 같은 꼴의 재발이다.

## 무슨 일이 있었나(시간순)
- 2026-12-27 11:22~12:19: CleverAIFox/dotfiles#33의 측정이 결과와 진행률을 `.tmp/hermes/`에 썼다. 이슈 본문이 그 경로를 지정했다.
- 측정 뒤 `just ship`(병합 뒤 `just sync`)이 `.tmp/`를 지웠다. 첫 결과 댓글은 "이번 원자료는 `just sync`의 정리 단계가 `.tmp/`를 지워 남아 있지 않다. 수치는 분석 노트에 옮겨 두었다"고 적었다.
- 같은 날 두 번째 측정(dotfiles#35)은 원자료를 `.bench/hermes/`에 두고, `.gitignore`와 `.clean-rules`의 둘 것에 넣었다. 정리 뒤 남은 것을 확인했다.

## 영향
- 첫 측정 회차별 답 전문을 다시 볼 수 없다. 표의 수치는 분석 노트에 남았다.

## 원인(왜 다섯 번)
1. 왜 지워졌나: `.tmp/`는 일회용이라 `just clean`이 묻지 않고 지운다(aind ADR-0002, ADR-0004).
2. 왜 `.tmp/`에 썼나: 이슈 본문이 진행률 파일 경로를 `.tmp/hermes/`로 정했다.
3. 왜 규칙을 어겼나: aind ADR-0004는 "이슈나 문서가 가리키는 파일은 `.tmp/`에 두지 않는다"고 정했지만, 이슈를 쓸 때도 실행할 때도 이 규칙을 걸러 주는 장치가 없다.
4. 왜 첫 사고 뒤에도 장치가 없었나: 첫 사고([[just clean이 넘겨받은 원고를 지움]])의 재발 방지가 `--dry-run`과 문서 규칙이었고, `just sync`는 `--dry-run` 없이 지운다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| dotfiles: 측정 원자료를 `.bench/`에 두고 `.clean-rules`의 둘 것에 넣었다(dotfiles#35) | 장치 | 끝남 |
| 템플릿: `.tmp/`를 지우기 전에 막거나 알리는 장치(CleverAIFox/aind#119). aind#153이 추적 파일이나 열린 이슈 본문이 가리키는 `.tmp/` 경로는 지우지 않고 알린다. 하위 저장소에는 aind 다음 릴리스로 들어간다 | 장치 | 끝남(aind#153, 2026-12-28 병합) |

## 배운 것
- 같은 사고가 다시 나면 문서 규칙만으로는 막지 못한 것이다. 장치로 올린다.
