---
type: project
created: 2026-12-26
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
repo: https://github.com/CleverAIFox/dotfiles
started: 2026-12-21
status: active
---
# dotfiles

> 한 줄 요약: 포맷 뒤 한 번에 복구하는 맥·윈도우 설정 코드 저장소. 이 노트는 dotfiles가 기대는 vault 노트의 색인이다.

## 링크
- 저장소: https://github.com/CleverAIFox/dotfiles (공개). aind 템플릿으로 만들었다.
- 시작일: ADR-0001의 날짜(2026-12-21). GitHub 저장소 생성은 2026-12-22이다.
- 구조: 집 폴더 파일은 chezmoi(`home/`), 맥 설정은 `macos/`(Brewfile, 설정 스크립트), 윈도우 설정은 `windows/`(winget 구성 파일, 앱 제거 스크립트)가 맡는다. 한 설정은 한 파일에만 적는다(README, ADR-0001).
- ADR(dotfiles `docs/adr/`):
  - 0001 설정 저장소 구조(2026-12-21): 원본은 GitHub 저장소, `.chezmoiroot`로 `home/`만 읽음, 비밀값은 넣지 않음
  - 0002 Hermes Agent 설치 판 고정과 셸 rc 보호(2026-12-24): 커밋 고정 URL + sha256 대조 + `--commit`
  - 0003 Hermes 기본 플러그인 제거와 Skill 자동 정리 정지(2026-12-25): `hermes plugins remove`, `hermes curator pause`

## 이 프로젝트에서 나온 노트
| 노트 | dotfiles에서 받치는 것 |
| --- | --- |
| [[chezmoi]] | `home/`과 `.chezmoiroot`, `modify_` 스크립트로 `~/.claude/settings.json`의 키만 맞추기 |
| [[WinGet Configuration(Microsoft)]] | `windows/windows.winget`, `winget configure test` |
| [[Mac 충전 한도(Apple)]] | 맥 체크리스트 H6 |
| [[macOS 화면 잠금 점검(CIS·Kolide)]] | 맥 체크리스트 H4 |
| [[자동 장치 암호화 요건(Microsoft)]] | 윈도우 체크리스트 H3 |
| [[Legion Y540 사양(Lenovo PSREF)]] | 윈도우 체크리스트 H4(지문 센서 없음, PIN만) |
| [[Hermes Agent 설치]] | `just hermes` 레시피(ADR-0002) |
| [[Skills 넣을 곳과 만드는 때]] | Hermes가 만든 Skill을 초안으로 두고 저장소로 올리는 경로 |
| [[Hermes Agent Skills]] | `just hermes`가 `~/dev`의 aind·dotfiles·maat·vault를 `hermes skills trust`로 신뢰 등록하고 curator를 멈춤(맥 체크리스트 E1, ADR-0003) |
| [[Claude Code 지침 파일 설정(pluginConfigs)]] | `~/.claude/settings.json`의 `instructionFiles` 고정(dotfiles#14) |
| [[Obsidian GitHub 동기화 플러그인 비교]] | Obsidian 읽기 전용 보관함 결정(dotfiles#12) |
