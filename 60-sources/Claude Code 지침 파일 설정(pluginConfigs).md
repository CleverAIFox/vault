---
type: source
created: 2026-12-25
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://code.claude.com/docs/en/settings-reference#pluginconfigs
creator: ["Anthropic"]
claim: Claude Code의 지침 파일 선택은 사용자 또는 관리형 설정의 pluginConfigs 키로 정하고, 다른 도구가 만든 settings.json에서는 Claude Code 안에서 바꾼 값이 다음 세션에 사라진다.
checked: 2026-12-25
---
# Claude Code 지침 파일 설정(pluginConfigs)

> 한 줄 요약: Claude Code 설정 문서 두 쪽. AGENTS.md를 읽을지 정하는 값을 settings 파일에 어디에 쓰는지, 그 파일을 dotfiles 같은 도구가 만들 때 무엇이 사라지는지를 적었다.

## 출처
- Anthropic, Claude Code 문서 "Settings reference"의 `pluginConfigs` 항목 (https://code.claude.com/docs/en/settings-reference#pluginconfigs), 날짜 표시 없음.
- Anthropic, Claude Code 문서 "Settings"의 "Use the /config menu", "Change a setting for one session", "A change you made in Claude Code is lost in new sessions" 절 (https://code.claude.com/docs/en/settings.md), 날짜 표시 없음.
- 확인 방법: 2026-12-25에 두 페이지의 마크다운(`settings-reference.md`, `settings.md`)을 받아 직접 읽음.

## 핵심
1. `pluginConfigs`는 플러그인 설정 대화상자의 민감하지 않은 답을 플러그인 ID별로 담는 키다. 범위는 "User or managed"이고 기본값은 없다. 프로젝트·로컬 설정의 값은 무시한다.
2. 내장 플러그인은 `@builtin`을 붙인 ID를 쓴다. AGENTS.md를 읽을지 정하는 Project instructions 설정은 `pluginConfigs["cc-plugin-agents-md@builtin"].options.instructionFiles`다. v2.1.285 전 ID는 `agents-md@builtin`이고, 그 뒤 판은 두 ID를 모두 읽는다.
3. Claude Code 안에서 새 세션용으로 저장한 선택은 `~/.claude/settings.json`에 쓰인다. 그 파일을 다른 도구가 만들거나 읽기 전용 사본에 링크하면 쓰기가 안 되어, 바뀐 값은 이번 세션에만 적용되고 다음 세션에는 없다.

## 절별 요약

| 문서·절 | 내용 |
| --- | --- |
| Settings reference, `pluginConfigs` | 형식: 플러그인 ID → `options`(이름 → 문자열·숫자·참거짓·문자열 배열), 선택 항목 `mcpServers`. 대화상자를 채우면 Claude Code가 사용자 설정에 써 준다. 민감한 값은 macOS 키체인에, 안 되면 `~/.claude/.credentials.json`에 둔다. |
| Settings reference, 무시하는 까닭 | 이 값이 플러그인의 훅·MCP·LSP 설정에 끼워 넣어지므로, 복제한 저장소가 값을 줄 수 없게 프로젝트·로컬 항목을 무시한다고 적혀 있다. |
| Settings, /config 메뉴 | /config에서 바꾼 값 대부분은 `~/.claude/settings.json`에, 출력 스타일은 `.claude/settings.local.json`에, 전역 설정은 `~/.claude.json`에 저장된다. |
| Settings, 한 세션만 바꾸기 | `--settings`(JSON 문자열이나 파일)는 사용자·프로젝트·로컬 파일보다 위, 관리형보다 아래에 놓이고 파일에 쓰지 않는다. |
| Settings, 새 세션에서 사라짐 | 예로 /model의 기본 모델을 든다. 해결책은 그 파일을 만드는 도구에서 키를 정하거나, 쓸 수 있는 파일로 바꾸는 것이다. |

## 이슈의 기록과 다른 점
- 이슈는 "도구가 만든 settings.json은 /config 변경이 다음 세션에 사라짐"으로 적었다. 문서의 해당 절은 /config를 직접 이름 대지 않고 "Claude Code 안에서 새 세션용으로 저장한 선택"이라 쓰고 /model을 예로 든다. /config도 `~/.claude/settings.json`에 쓴다는 것은 "Use the /config menu" 절에 따로 있다. 두 절을 합치면 이슈의 기록과 같은 결론이 나온다(두 절을 이어 읽은 결과이며, 한 문장으로 적힌 것은 아님).
- 범위 "User or managed", 옛 ID `agents-md@builtin`, 기준 판 v2.1.285는 이슈의 기록과 같다. 다만 memory 문서는 이 항목을 `--settings` 파일에서도 읽는다고 적어(settings-reference의 범위 표기에는 없음), 두 쪽의 표현이 조금 다르다.

## 내 생각
- dotfiles로 `~/.claude/settings.json`을 링크해 관리한다면, Project instructions는 /config가 아니라 dotfiles의 원본 파일에 `pluginConfigs` 항목으로 적어야 남는다. 옛 판과 같이 쓸 때는 `agents-md@builtin`도 함께 둔다(추정: 두 ID를 다 적어도 v2.1.285 이후는 둘 다 읽는다는 것까지만 문서에 있고, 값이 다를 때 어느 쪽이 이기는지는 적혀 있지 않음).
- 저장소의 `.claude/settings.json`에 적으면 무시되므로, 팀 전체에 강제하려면 관리형 설정을 써야 한다.

## 어디에 쓸까
- [[Claude Code AGENTS.md 읽기(Anthropic)]]
- [[08 형상 관리]]
