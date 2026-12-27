---
type: source
created: 2026-12-25
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Software
access: public
basis: claim
source_kind: official-docs
url: https://www.chezmoi.io/
creator: ["Tom Payne (twpayne)"]
claim: chezmoi는 원본 상태(source state)와 기기별 설정으로 목표 상태를 계산해 집 폴더를 맞추는 dotfile 관리 도구이며, 템플릿으로 기기 차이를, 비밀번호 관리자 함수와 파일 암호화로 비밀값을 다룬다.
checked: 2026-12-25
---
# chezmoi

> 한 줄 요약: 여러 기기의 개인 설정 파일(dotfile)을 git 저장소 하나를 원본으로 관리하는 도구. dotfiles 저장소의 `home/`을 집 폴더에 놓는 데 쓴다.

## 출처
- Tom Payne(twpayne, 저장소 LICENSE의 저작권자) 외, chezmoi 공식 문서(https://www.chezmoi.io/). 첫 화면에 "The latest version of chezmoi is 2.75.0" 표시. GitHub 릴리스 v2.75.0(2026-12-09, `gh release list -R twpayne/chezmoi`로 Latest 확인). 2026-12-25에 첫 화면, What does chezmoi do?, Reference > Concepts, User guide > Templating·Password managers·Encryption, Reference > Special files > .chezmoiroot, modify_ 스크립트 절을 직접 읽음.

## 핵심
1. chezmoi는 현재 기기의 목표 상태(target state)를 계산한 뒤 대상 폴더(보통 `~`)를 그 상태로 바꾼다. 목표 상태는 원본 상태, 설정 파일, 현재 대상 상태로 계산한다(Concepts).
2. 이름이 `.tmpl`로 끝나거나 `.chezmoitemplates` 안에 있는 파일은 Go text/template(+sprig 함수) 템플릿으로 읽는다. `.chezmoi.os` 같은 내장 변수로 기기마다 내용을 바꾼다(Templating).
3. 비밀값은 두 길이 있다. 템플릿 안에서 비밀번호 관리자 함수로 적용 시점에 값을 받아 넣거나(예 `onepasswordRead`), 파일을 age·gpg·git-crypt·transcrypt로 통째로 암호화해 `encrypted_` 속성으로 둔다(Password managers, Encryption).

## 절별 요약
| 개념 | 뜻(Concepts 절) |
| --- | --- |
| destination directory | chezmoi가 관리하는 폴더. 보통 집 폴더 |
| target | 대상 폴더 안의 파일·폴더·심볼릭 링크 하나 |
| source state | 집 폴더가 어때야 하는지 선언한 것. 일반 파일과 폴더로만 이루어짐 |
| source directory | 원본 상태를 두는 곳. 기본값 `~/.local/share/chezmoi` |
| config file | 기기별 데이터. 기본값 `~/.config/chezmoi/chezmoi.toml` |
| target state | 원본·설정·현재 상태로 계산한 바람직한 상태. 실행할 스크립트, 지울 대상도 포함 |
| working tree | git 작업 트리. 원본 폴더와 같거나 그 상위일 수 있음 |

- `.chezmoiroot`: 원본 폴더 맨 위에 있으면, 그 안에 적힌 상대 경로에서 원본 상태를 읽는다. 다른 파일보다 먼저 읽는다(Special files).
- `modify_` 스크립트: 현재 파일 내용을 표준 입력으로 받고, 표준 출력을 새 내용으로 쓴다. 파일 일부만 고칠 때 쓴다. 파일이 없으면 입력이 비어 있으니 스크립트가 전체를 써야 한다.
- 템플릿 데이터는 `.chezmoi`(내장) → `.chezmoidata.*` → 설정 파일의 `data` 순으로, 뒤의 것이 앞을 덮는다. 확인은 `chezmoi data`, 시험은 `chezmoi execute-template`.
- 단일 정적 바이너리로 배포되고 git이나 Python도 필요 없으며 root 권한이 필요 없다(첫 화면).
- 실제로 바꾸기 전에 볼 수 있게 dry run·verbose 모드가 있다(What does chezmoi do?).

## 내 생각
- dotfiles는 `.chezmoiroot`로 `home/`만 원본으로 읽게 해서 저장소 최상위의 aind 파일이 집 폴더에 깔리지 않게 한다. 문서의 `.chezmoiroot` 정의가 이 구조의 근거다.
- `~/.claude/settings.json`처럼 다른 프로그램도 쓰는 파일은 통째로 덮지 않고 `modify_` 스크립트로 필요한 키만 맞춘다. dotfiles ADR-0001은 비밀값을 넣지 않는다고 정했으므로, 나중에 비밀값이 필요하면 비밀번호 관리자 함수와 파일 암호화 중 하나를 따로 결정한다.
- ADR-0001에 "chezmoi 2.75.0으로 확인"이라 적혀 있고 오늘 최신판도 2.75.0이다.

## 어디에 쓸까
- [[08 형상 관리]]
- [[06 운영]]
