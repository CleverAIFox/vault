---
type: source
created: 2026-12-25
area: [configuration, security]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
url: https://hermesagent.com/docs/user-guide/features/skills
creator: ["Nous Research"]
part_of: []
claim: Hermes Agent는 저장소 안의 프로젝트 Skill을 hermes skills trust로 신뢰하기 전에는 읽지 않고, 이름이 겹치면 project → local → skills.create_dir → external_dirs 순서로 앞의 것을 쓴다.
checked: 2026-12-25
archive:
---
# Hermes Agent Skills

> 한 줄 요약: Hermes Agent의 Skill 폴더 구성, 외부 폴더(external_dirs), 프로젝트 Skill의 신뢰(trust)와 우선순위를 다룬 공식 문서.

## 출처
- Nous Research, Hermes Agent 문서 「Skills System」(User Guide › Features). 판·날짜 표시 없음. 2026-12-25에 페이지를 직접 읽음.
- 공식 여부: GitHub NousResearch/hermes-agent README의 「Documentation」 표가 「Skills System」으로 이 페이지를 링크한다(2026-12-25 README 확인).

## 핵심 세 줄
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

## 내 생각
- aind 저장소의 `.agents/skills/`를 Hermes에서 쓰려면 저장소마다 한 번 `hermes skills trust`가 필요하다. dotfiles 레시피가 `skills.trusted_project_dirs`를 직접 쓸지, 명령을 부를지 정한다(추정).
- 여러 도구가 함께 쓰는 `~/.agents/skills`는 `external_dirs`에 넣되 우선순위가 가장 낮다는 점을 기억한다.

## 어디에 쓸까
- [[Hermes Agent 맥락 파일]]
- [[Claude Code AGENTS.md 읽기]]
