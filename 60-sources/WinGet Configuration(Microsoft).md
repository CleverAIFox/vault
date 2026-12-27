---
type: source
created: 2026-12-25
area: [configuration, operations]
subject: [ccs/software-and-its-engineering]
tags: [company/microsoft]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://learn.microsoft.com/en-us/windows/package-manager/configuration/
creator: ["Microsoft"]
claim: WinGet Configuration은 설치할 패키지와 PowerShell DSC 리소스로 적용할 설정을 YAML 파일 하나에 선언하고 winget configure로 적용·확인하며, winget configure는 WinGet v1.6.2631 이상이 필요하다.
checked: 2026-12-25
---
# WinGet Configuration(Microsoft)

> 한 줄 요약: Windows 기기 설정을 선언형 YAML 파일(`.winget`)로 적고 `winget configure`로 적용하는 Microsoft 공식 방식. dotfiles의 `windows/windows.winget` 근거다.

## 출처
- Microsoft Learn, "WinGet Configuration"(ms.date 2026-12-18), "configure command (winget)"(ms.date 2026-07-19), "How to author a WinGet Configuration file"(…/configuration/create, ms.date 2023-09-28, 갱신 2026-03-27). 2026-12-25에 세 페이지를 직접 읽음.
- 스키마 주소 `https://aka.ms/configuration-dsc-schema/`가 가리키는 곳과 microsoft/winget-cli 저장소의 `schemas/JSON/configuration` 폴더 목록, `gh release list -R microsoft/winget-cli`도 같은 날 확인.

## 핵심
1. 구성 파일은 YAML(JSON 스키마 있음)로 쓰고, PowerShell DSC로 OS 설정을, `winget configure`로 적용을 시작한다. 단계 순서가 아니라 원하는 최종 상태를 선언한다(Configuration FAQ).
2. 리소스 순서는 결과에 영향이 없고 일부는 병렬로 돈다. 순서가 필요하면 `dependsOn`으로 적는다. assertion이 실패하면 그것에 기대는 리소스만 실패하고 나머지는 계속 진행하므로, 끝난 뒤 실패를 확인하는 것은 사용자 몫이다.
3. 필요 조건은 Windows 10 1809(빌드 17763) 이상 또는 Windows 11, WinGet v1.6.2631 이상이다(configure command, Prerequisites). `test` 하위 명령은 시스템이 파일의 원하는 상태와 맞는지 본다.

## 절별 요약
| 항목 | 오늘 확인한 값 | 어디서 |
| --- | --- | --- |
| 파일 첫 줄 | `# yaml-language-server: $schema=https://aka.ms/configuration-dsc-schema/<최신 스키마 번호>` | create 문서 File format |
| 문서 예시의 스키마 | 0.2, `configurationVersion: 0.2.0` | create 문서 예시 |
| `aka.ms/configuration-dsc-schema/`(번호 없음) | `configuration.schema.0.2.json`으로 이동 | 리디렉션 확인 |
| 저장소의 스키마 파일 | 0.1, 0.2 두 개 | winget-cli `schemas/JSON/configuration` |
| `…/0.3` 주소 | PowerShell/DSC의 `schemas/2023/08/config/document.json`(DSC v3 문서 스키마)으로 이동 | 리디렉션 확인 |
| DSC v3 | "WinGet Configuration v3"에서는 DSC v3 문서 스키마를 쓴다 | Configuration FAQ |
| winget 최소 판 | v1.6.2631 | configure command, Prerequisites |
| winget 최신 정식판 | 1.30.320(2026-12-08, Latest). 1.29 계열 마지막은 1.29.380(2026-09-21) | GitHub 릴리스 |

- 하위 명령: `show`, `list`, `test`, `validate`, `export`. 별칭은 `configuration`, `dsc`.
- 파일 이름 관례는 `.winget` 확장자. git 프로젝트는 `./.config/configuration.winget`에 둔다.
- 남이 만든 구성 파일은 내용과 리소스 출처를 먼저 확인하라고 문서마다 경고한다.

## 이슈의 기록과 다른 점
- 이슈의 "winget 1.29"는 dotfiles가 검증한 판(`windows.winget` 머리말 "검증한 판: Windows 11 26H2, winget 1.29")이지 필요 조건이 아니다. 문서의 필요 조건은 v1.6.2631 이상이고, 오늘 최신 정식판은 1.30.320이다.
- "schema 0.2"는 오늘도 번호 없는 스키마 주소가 가리키는 판이다. 다만 DSC v3 문서 스키마를 쓰는 길(`…/0.3` 주소, "WinGet Configuration v3")이 따로 있다. 이것을 0.2의 후속으로 봐야 하는지는 문서에 적혀 있지 않다(확인 필요).

## 내 생각
- dotfiles README의 `winget configure test -f windows\windows.winget`는 문서의 `test` 하위 명령과 같아, 적용과 드리프트 확인을 같은 파일로 한다.
- 실패한 리소스가 있어도 나머지가 계속 적용되므로, 적용 뒤 `test`를 다시 돌려 틀린 항목을 보는 순서가 맞다.
- 스키마를 0.3/DSC v3로 옮길지는 winget 판을 올릴 때 따로 정한다(추정).

## 어디에 쓸까
- [[08 형상 관리]]
- [[06 운영]]
