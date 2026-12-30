---
type: source
created: 2026-12-30
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.renovatebot.com/config-presets/
creator: [Mend]
claim: Renovate는 설정의 extends 배열로 저장소에 둔 JSON·JSONC·JSON5 프리셋 파일을 읽고, 태그를 적지 않으면 그 저장소의 기본 브랜치에서 읽으며, local> 접두어는 Renovate가 도는 같은 플랫폼에서 프리셋을 찾고 github.com에서는 github>와 같게 동작한다.
checked: 2026-12-30
---
# 공유 설정 프리셋(Renovate)

> 한 줄 요약: Renovate 설정을 여러 저장소가 나누어 쓰도록 프리셋 파일을 어디에 두고 어떤 이름으로 extends 하는지 설명하는 공식 문서다.

## 출처
- 원제: Shareable Config Presets - Mend Renovate CLI Docs
- 저자·기관: Mend, Renovate 문서
- 판/날짜: 쪽 아래에 이 문서가 Mend Renovate 45.60.0에 맞춘 것이라고 적혀 있다.
- 읽은 곳: https://docs.renovatebot.com/config-presets/ 전체(Extending from a preset, Preset Hosting, Preset File Naming, GitHub, Self-hosted Git / current Git server, GitHub-hosted Presets, Local presets, Relative preset references, Ignoring relative references, Fetching presets from an HTTP server)(2026-12-30 읽음)
- 종류: 공식 문서(도구 문서). 이 도구의 동작의 근거로만 쓴다. 더 좋은 자료: 도구 동작은 이 문서가 원자료다.

## 핵심
1. 공유 프리셋은 JSON, JSONC, JSON5 형식이어야 하고 다른 형식은 지원하지 않는다(머리말). 같은 문서 묶음의 [[설정 옵션(Renovate)]] 쪽은 「JSON과 JSON5」라고만 적어 두 쪽이 조금 다르다.
2. 프리셋은 설정의 `extends` 배열에 넣어 쓰고, 프리셋 안에서 다른 프리셋을 다시 확장할 수 있다(Extending from a preset).
3. 프리셋은 보통 Renovate가 도는 것과 같은 플랫폼의 저장소에 둔다. HTTP 서버에서 받을 수도 있다. npm 기반 프리셋은 폐기 예정이다. Git 태그를 적어 공유 설정의 특정 릴리스를 쓸 수 있다(Preset Hosting).
4. 파일 이름을 빼면(예: `github>abc/foo`) 그 저장소의 `default.json`을 찾는다. 다른 파일은 `//` 뒤에 경로를 적는다(예: `github>abc/foo//alternative-name.json5`). 기본 프리셋 파일 이름으로 `renovate.json`을 쓰는 것은 폐기 예정이다(Preset File Naming).
5. 표의 「Git tag」 열은 태그(`#1.2.3`)를 적지 않은 모든 형식에서 「Default branch」다. 즉 태그가 없으면 기본 브랜치에서 읽는다(GitHub, Self-hosted Git 표). GitHub에 둔 프리셋은 그 프리셋 저장소의 기본 브랜치 설정을 쓴다고 따로 적는다(GitHub-hosted Presets).
6. `local>`은 현재 Git 서버에서 프리셋을 찾는다. 자체 호스팅(예: GitHub Enterprise Server)에서 쓰라고 하고, github.com에서 써도 `github>`라고 쓴 것처럼 동작한다. `local>abc/foo//path/xyz`는 그 저장소의 `path/xyz.json`을 기본 브랜치에서 읽는다(Self-hosted Git / current Git server).
7. 로컬 프리셋은 대상 저장소와 「같은 플랫폼」에 둔 프리셋이다. 접두어 없이 `owner/name`으로 쓰거나 `local>owner/name`으로 쓴다(Local presets). 문서는 「같은 저장소」가 아니라 「같은 플랫폼」이라고 쓴다.
8. 경로(`//path`)와 하위 프리셋(`:sub`) 문법은 함께 쓸 수 없다(Self-hosted Git 절의 Tip).
9. 프리셋 안에서는 `./x`, `../x`, `/x` 같은 상대 참조로 같은 저장소의 다른 프리셋을 가리킬 수 있고, 참조하는 프리셋의 태그를 물려받는다. 저장소 자신의 `renovate.json`에서는 상대 참조를 받지 않는다. 설정 검사기(`renovate-config-validator`)는 이것을 잡지 못해 실행할 때에야 실패한다(Relative preset references).
10. `ignorePresets`에는 해석된 절대 형식(물려받은 태그 포함)을 적어야 한다. 저장소 설정에 `ignorePresets`가 있으면 그것을 쓰고, 없을 때만 프리셋의 것을 쓴다. 풀 수 없는 상대 참조는 그 프리셋을 확장하는 모든 저장소에서 설정 오류를 낸다(Ignoring relative references).
11. 이 쪽은 `extends`가 가리키는 파일이 없거나 빈 객체(`{}`)일 때 어떻게 되는지 적지 않는다.

## 어디에 쓸까
- aind#202(하위 저장소가 자기 Renovate 규칙을 둘 자리): `local>owner/repo//path/file`로 같은 저장소의 파일을 extends 하고, 태그가 없으면 기본 브랜치에서 읽는다는 근거. 없는 파일과 빈 객체의 동작은 이 문서에 없고, vault#265는 Renovate 45.60.0을 실행해 확인했다고 적었다(문서에 없음).
- [[Renovate GitHub App 실행]]
