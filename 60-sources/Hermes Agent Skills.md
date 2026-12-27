---
type: source
created: 2026-12-25
area: [configuration, security]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://hermesagent.com/docs/user-guide/features/skills
creator: ["Nous Research"]
claim: Hermes Agent는 저장소 안의 프로젝트 Skill을 hermes skills trust로 신뢰하기 전에는 읽지 않고, 이름이 겹치면 project → local → skills.create_dir → external_dirs 순서로 앞의 것을 쓴다.
checked: 2026-12-26
---
# Hermes Agent Skills

> 한 줄 요약: Hermes Agent의 Skill 폴더 구성, 외부 폴더(external_dirs), 프로젝트 Skill의 신뢰(trust)와 우선순위를 다룬 공식 문서.

## 출처
- Nous Research, Hermes Agent 문서 「Skills System」(User Guide › Features). 판·날짜 표시 없음. 2026-12-25에 페이지를 직접 읽음. 2026-12-26에 다시 읽어 위 셋이 그대로인지 확인하고, 「Skills System」 머리글, 「Agent-Managed Skills」, 「When the Agent Creates Skills」, 「What a skill entry looks like」, 「Gating agent skill writes」, 「Redirecting Skill Creation」 절을 더 읽음. Skills Hub, 묶음 Skill, 플랫폼별 Skill 절은 원문 못 읽음.
- 공식 여부: GitHub NousResearch/hermes-agent README의 「Documentation」 표가 「Skills System」으로 이 페이지를 링크한다(2026-12-25 README 확인).

## 핵심
1. 기본 Skill 폴더는 `~/.hermes/skills/`이고, `skills.external_dirs`(`~/.hermes/config.yaml`)에 적은 폴더도 함께 읽는다. 없는 경로는 오류 없이 건너뛴다.
2. 저장소 안의 `<project-root>/.hermes/skills/`와 `<project-root>/.agents/skills/`는 프로젝트 Skill이다. 처음에는 읽지 않고 알림만 보이며, `hermes skills trust [경로]`로 신뢰해야 읽는다. 신뢰한 루트는 `skills.trusted_project_dirs`에 저장된다.
3. 같은 이름이 여러 곳에 있으면 project → local(`~/.hermes/skills/`) → `skills.create_dir` → `external_dirs` 순서로 앞의 것이 이기고, 가려진 쪽은 로그에 남는다.

## 절별 요약
| 절 | 내용(요약) |
| --- | --- |
| External Skill Directories | `~`와 `${VAR}`를 쓸 수 있다. 쓰기 권한이 있으면 에이전트가 외부 폴더의 Skill도 고칠 수 있다. 쓰기 보호가 아니므로 읽기 전용은 파일 권한으로 지킨다 |
| skills.create_dir | 에이전트가 새로 만드는 Skill의 위치를 바꾼다. 기본은 `~/.hermes/skills/` |
| Project-Local Skills | 프로젝트 루트는 `.git`이 있는 가장 가까운 상위 폴더(worktree·submodule 포함). `hermes skills untrust`로 신뢰를 거둔다. `skills.project_discovery: false`면 찾지도 않는다 |
| Precedence | 프로젝트 Skill이 가장 높다. 색인에 `[project]` 표시가 붙고, curator가 고치지 않으며 새 Skill은 프로젝트 폴더에 쓰지 않는다 |
| Duplicate skill names | 한 폴더 안에서 같은 이름이 둘이면 고르지 않고 오류로 상대 경로를 고르게 한다 |
| Scan-time quarantine | 신뢰한 저장소라도 프로젝트 Skill마다 보안 검사를 하고, 위험 판정이면 격리한다. 결과는 저장소 밖 `~/.hermes/cache/project_skill_scans/`에 캐시한다 |
| Non-interactive surfaces | cron 같은 비대화 실행은 묻지도 스스로 신뢰하지도 않고, 대화형에서 정한 신뢰를 따른다 |
| Skills System(머리글) | Skill은 agentskills.io 공개 표준과 호환된다. "All skills live in ~/.hermes/skills/ — the primary directory and source of truth." 허브에서 깐 것과 에이전트가 만든 것도 여기에 들어간다 |
| Agent-Managed Skills | 에이전트는 `skill_manage` 도구로 자기 Skill을 만들고 고치고 지운다. 문서는 이것을 에이전트의 절차 기억(procedural memory)이라 부른다. 기억(memory)은 늘 맥락에 있어야 할 작고 오래가는 사실을, Skill은 필요할 때만 읽을 긴 절차를 담는다 |
| When the Agent Creates Skills | 시스템 프롬프트가 쉽지 않은 작업 흐름을 남기라고 시킨다. 실제로는 반복할 만한 여러 단계 흐름을 찾았을 때, 오류·막다른 길 끝에 되는 길을 찾았을 때, 사용자가 접근을 바로잡았을 때다. 횟수 기준은 없다 |
| What a skill entry looks like | Skill에는 사고 이야기, PR·이슈 번호, 날짜를 쓰지 않고 일반화한 규칙만 쓴다. 매 턴 읽는 저장소 AGENTS.md나 도구 설명을 되풀이하지 않는다 |
| Gating agent skill writes | 기본값(`skills.write_approval: false`)은 에이전트가 Skill을 자유롭게 쓴다. 대화 뒤 배경 검토도 쓴다. `true`면 모든 `skill_manage` 쓰기를 `~/.hermes/pending/skills/`에 쌓아 두고 사람이 승인한다. 일반 파일 도구나 터미널로 직접 고치는 것은 막지 않는다 |
| Redirecting Skill Creation | `skills.create_dir`로 새 Skill을 git이 추적하는 저장소 같은 다른 폴더에 쓰게 할 수 있다. 번들 동기화, 허브, curator는 여전히 `~/.hermes/skills/`에서 돈다 |

## 내 생각
- aind 저장소의 `.agents/skills/`를 Hermes에서 쓰려면 저장소마다 한 번 `hermes skills trust`가 필요하다. dotfiles의 `just hermes`는 명령을 부르는 쪽을 택해 `~/dev`의 aind·dotfiles·maat·vault를 신뢰 등록한다(dotfiles 맥 체크리스트 E1, 2026-12-26 확인).
- 여러 도구가 함께 쓰는 `~/.agents/skills`는 `external_dirs`에 넣되 우선순위가 가장 낮다는 점을 기억한다.
- 문서는 `~/.hermes/skills/`를 "source of truth"라 부르지만, 「Skills 넣을 곳과 만드는 때」는 그곳을 초안 자리로 보고 저장소에 병합된 Skill을 정본으로 정했다(사용자 결정). Hermes 안에서의 원본과 vault·aind가 말하는 정본은 다른 뜻이다.
- 같은 이름이면 프로젝트 Skill이 이기므로, 승격한 뒤 초안을 남겨 두어도 그 저장소 안에서는 가려진다. 다른 저장소에서는 초안이 계속 읽힌다. 초안을 지우는 규칙(두 벌 금지)이 필요한 까닭이다(추정).
- Hermes는 한 번의 바로잡음에도 Skill을 만든다. 원고의 만드는 때(세 번 반복, 또는 기계로 못 막는 사고)보다 문턱이 낮으니, 자동으로 생긴 Skill은 초안으로 보는 것이 맞다.

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]
- [[dotfiles]]
- [[Hermes Agent 맥락 파일]]
- [[Claude Code AGENTS.md 읽기(Anthropic)]]
