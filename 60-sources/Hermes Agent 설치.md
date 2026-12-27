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
url: https://hermesagent.com/docs/getting-started/installation
creator: ["Nous Research"]
claim: Hermes Agent CLI는 macOS·Linux·WSL2에서 install.sh 한 줄로 설치하고, 데스크톱 묶음은 macOS 13 이상 Apple 실리콘에서만 쓸 수 있다.
checked: 2026-12-25
---
# Hermes Agent 설치

> 한 줄 요약: Hermes Agent의 공식 설치 안내. 명령줄만 쓸 때는 install.sh(Windows는 install.ps1)를 쓰고, 데스크톱 묶음에는 OS와 CPU 조건이 있다.

## 출처
- Nous Research, Hermes Agent 문서 「Installation」(Getting Started). 판·날짜 표시 없음. 2026-12-25에 페이지를 직접 읽음. 같은 날 GitHub 릴리스 목록의 최신 안정판은 v1.1.0(2026-12-23)이다.
- 공식 여부: GitHub NousResearch/hermes-agent README의 「Documentation」 절이 모든 문서가 hermesagent.com/docs에 있다고 안내하고, 설치 절도 이 페이지를 「installation methods」로 링크한다(2026-12-25 README 확인).

## 핵심
1. 데스크톱 없이 명령줄만: Linux·macOS·WSL2는 `curl -fsSL https://hermesagent.com/install.sh | bash`, Windows는 PowerShell에서 install.ps1. 나중에 `hermes desktop`으로 데스크톱을 설치할 수 있다.
2. macOS 데스크톱 묶음은 macOS 13 Ventura 이상, Apple 실리콘(arm64)만 지원한다. DMG를 열어 앱을 Applications로 복사한다. Intel Mac과 macOS 12 이하는 install.sh를 쓰라고 안내한다.
3. POSIX 스크립트는 코드를 `~/.hermes/hermes-agent/`, 실행 파일을 `~/.local/bin/hermes`, 사용자 데이터를 `~/.hermes/`(HERMES_HOME으로 바꿈)에 둔다.

## 절별 요약
| 절 | 내용(요약) |
| --- | --- |
| Desktop packages | Windows는 Windows 11 22H2 이상(Store 또는 .appinstaller), Linux AppImage는 아직 내려받기 페이지가 없다 |
| What the source installer does | 소스를 받고 uv를 부트스트랩한 뒤 PM이 고정된 Python·Node.js·ripgrep 등을 넣는다. 브라우저(Chromium)와 computer-use 드라이버도 기본 설치이고 `--skip-browser`, `--skip-computer-use`로 뺄 수 있다 |
| 채널 | 새 설치는 최신 안정판. `--channel main`으로 main 끝을 받는다 |
| 비대화 설치 | `--non-interactive`, 게이트웨이 서비스는 `--install-gateway-service` 또는 `--no-gateway-service`로 미리 정한다 |
| Prerequisites | POSIX 스크립트는 Git, curl, tar, SHA-256 도구가 필요하다. PATH의 uv는 쓰지 않고 검증된 uv를 받는다. 현재 1차 설치는 Python 3.14에서 돈다 |
| After Installation | 셸을 다시 읽고 `hermes`. 설정은 `hermes model`, `hermes config set`, `hermes setup`. 진단은 `hermes doctor` |

- Homebrew: 이 페이지와 README에 Homebrew 설치 경로가 없다(2026-12-25에 두 문서에서 brew를 찾아 0건). Nix는 「최선 노력」으로만 지원한다고 적혀 있다.

## 내 생각
- dotfiles의 `just hermes` 레시피는 Brewfile이 아니라 install.sh를 쓰는 것이 맞다. 무인 실행이면 `--non-interactive`와 게이트웨이 선택 플래그를 함께 준다(추정).
- 설치 스크립트가 브라우저와 computer-use 드라이버까지 기본으로 넣으니, 필요 없으면 skip 플래그를 쓴다.

## 어디에 쓸까
- [[Hermes Agent 맥락 파일]]
