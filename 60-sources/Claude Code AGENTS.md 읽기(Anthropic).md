---
type: source
created: 2026-12-23
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://code.claude.com/docs/en/memory
creator: ["Anthropic"]
claim: Claude Code는 v2.1.277부터 AGENTS.md를 프로젝트 지침으로 읽되, 기본값으로는 작업 폴더나 그 위에 CLAUDE.md가 없을 때만 읽는다.
checked: 2026-12-26
---
# Claude Code AGENTS.md 읽기(Anthropic)

> 한 줄 요약: Claude Code 공식 문서 "How Claude remembers your project". aind가 지침 파일을 AGENTS.md 하나로 두는 근거다.

## 출처
- 저자·기관: Anthropic, Claude Code 문서(memory). 페이지 날짜는 표시 없음
- 읽은 곳: https://code.claude.com/docs/en/memory.md (마크다운 판). 2026-12-26에 다시 읽어 아래 핵심 셋이 그대로인지 확인하고, 「CLAUDE.md vs auto memory」, 「When to add to CLAUDE.md」, 「Write effective instructions」의 크기 항목, 「Organize rules with .claude/rules/」 머리, 「Auto memory」, 「Claude isn't following my CLAUDE.md」를 더 읽음. 대규모 팀 배포, 추가 폴더 읽기 절은 원문 못 읽음.

## 핵심
1. AGENTS.md를 직접 읽으려면 Claude Code v2.1.277 이상이 필요하다.
2. 기본값은 작업 폴더나 그 위에 CLAUDE.md(.claude/CLAUDE.md, CLAUDE.local.md 포함)가 없을 때만 AGENTS.md를 읽는다. ~/.claude/CLAUDE.md는 따지지 않는다.
3. CLAUDE.md에 `@AGENTS.md`를 적어 가져올 수 있고, /config의 Project instructions 설정이나 settings 파일의 `pluginConfigs`로 둘 다 읽게 바꿀 수 있다.

## 절별 요약
- 설정 값 넷("Choose which instruction files load" 절의 표):
  - `claude-md-or-agents-md`(기본): CLAUDE.md를 읽고, 작업 폴더나 그 위에 CLAUDE.md·CLAUDE.local.md가 없으면 AGENTS.md를 읽는다.
  - `claude-md-and-agents-md`: 둘 다 읽는다. 폴더마다 CLAUDE.md를 먼저, AGENTS.md를 뒤에 읽고, 가져오기나 심볼릭 링크로 이미 읽은 AGENTS.md는 다시 읽지 않는다.
  - `claude-md`: CLAUDE.md만 읽는다.
  - `managed-only`: 시작할 때 관리형 CLAUDE.md와 자동 메모리만 읽는다. 하위 폴더의 CLAUDE.md, `.claude/rules/`, 경로 규칙은 필요할 때 여전히 읽는다.
- settings 파일로 정할 때: `pluginConfigs`의 `cc-plugin-agents-md@builtin` 아래 `options.instructionFiles`. `~/.claude/settings.json`, `--settings` 파일, 관리형 설정에서만 읽고 프로젝트·로컬 settings의 값은 무시한다. 자세한 것은 [[Claude Code 지침 파일 설정(pluginConfigs)]].
- v2.1.285 전에는 플러그인 ID가 `agents-md@builtin`이었다. v2.1.285 이후는 두 ID를 모두 읽는다.
- AGENTS.md를 읽지 못하는 경우: v2.1.277 전 판, `/plugin`으로 내장 플러그인을 끈 경우, v2.1.276 이하에서 올린 뒤 첫 세션 일부. v2.1.281 전에는 Amazon Bedrock이나 텔레메트리를 끈 세션 등도 CLAUDE.md만 읽었다.
- CLAUDE.local.md도 "CLAUDE.md가 있음"으로 센다. AGENTS.md에 기대는 저장소에 CLAUDE.local.md를 더하면 AGENTS.md를 읽지 않으므로, 그때는 `claude-md-and-agents-md`로 바꾸라고 안내한다.
- AGENTS.local.md, AGENTS.override.md, `.agents/` 아래 파일은 읽지 않는다.
- 변경 기록에서 AGENTS.md를 처음 언급한 판은 「확인 필요」.

### 무엇을 어디에 두나(2026-12-26 추가)
- 「CLAUDE.md vs auto memory」: CLAUDE.md(사람이 씀, 지시와 규칙, 매 세션 읽음)와 자동 기억(Claude가 씀, 배운 것과 패턴, `MEMORY.md`의 처음 200줄 또는 25KB까지 읽음)을 나눈다. 둘 다 맥락일 뿐 강제 설정이 아니라고 하고, Claude가 무엇을 정하든 막으려면 PreToolUse 훅을 쓰라고 한다.
- 「When to add to CLAUDE.md」: 매 세션 쥐고 있어야 할 사실(빌드 명령, 규칙, 프로젝트 구조, "늘 X를 하라")만 둔다. 여러 단계 절차이거나 코드의 한 부분에만 해당하면 Skill이나 경로 한정 규칙으로 옮기라고 한다. 더할 때의 예로 "Claude makes the same mistake a second time"을 든다.
- 「Organize rules」: 늘 맥락에 둘 필요 없는 작업별 지시는 Skill로 두라고 한다. Skill은 부르거나 Claude가 관련 있다고 볼 때만 읽힌다.
- 「Claude isn't following my CLAUDE.md」: 커밋 전이나 파일 편집 뒤처럼 정해진 때에 꼭 돌아야 하는 지시는 훅으로 쓰라고 한다. 훅은 Claude의 판단과 상관없이 돈다.
- 크기: CLAUDE.md 한 파일은 200줄 아래를 목표로 한다.
- 자동 기억: 저장소마다 `~/.claude/projects/<project>/memory/`에 두고, `MEMORY.md`는 한 줄에 하나씩 적는 색인이다. 기억 종류는 user, feedback, project, reference 넷이고, 코드에서 알 수 있는 것과 CLAUDE.md에 이미 있는 것은 적지 않는다.

## 내 생각
- 저장소에 CLAUDE.md를 두지 않으면 AGENTS.md 하나로 Claude Code와 다른 에이전트가 같은 지침을 읽는다.
- AGENTS.md가 PROJECT.md를 가리키므로, PROJECT.md는 자동으로 읽히지 않고 에이전트가 지시를 따라 연다.
- 개인용 CLAUDE.local.md를 만들면 AGENTS.md가 빠지니, 만들려면 사용자 설정에서 `claude-md-and-agents-md`를 먼저 켠다.

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]
- aind ADR-0001(에이전트 규칙 소유 분리)
- vault PROJECT.md
- [[Claude Code 지침 파일 설정(pluginConfigs)]]
