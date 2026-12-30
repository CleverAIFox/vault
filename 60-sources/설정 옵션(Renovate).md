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
url: https://docs.renovatebot.com/configuration-options/
creator: [Mend]
claim: Renovate는 저장소의 설정 파일을 정해진 위치 목록에서 처음 찾은 것 하나로 읽고, baseBranchPatterns를 지정해도 늘 기본 브랜치의 설정을 쓰며, ignorePresets로 extends 안에 중첩된 프리셋까지 뺄 수 있다.
checked: 2026-12-30
---
# 설정 옵션(Renovate)

> 한 줄 요약: Renovate 저장소 설정 파일을 어디에 두는지와 설정 옵션 하나하나(기본값, 범위, 환경 변수)를 적은 공식 참조 문서다.

## 출처
- 원제: Configuration Options - Mend Renovate CLI Docs
- 저자·기관: Mend, Renovate 문서
- 판/날짜: 쪽 아래에 이 문서가 Mend Renovate 45.60.0에 맞춘 것이라고 적혀 있다.
- 읽은 곳: https://docs.renovatebot.com/configuration-options/ 의 머리말, Locations for configuration filenames, `extends`, `ignorePresets` 절(2026-12-30 읽음). 다른 옵션 절은 읽지 않았다.
- 종류: 공식 문서(도구 참조). 이 도구의 동작의 근거로만 쓴다. 더 좋은 자료: 도구 동작은 이 문서가 원자료다. 이 쪽은 `docs.renovatebot.com/renovate-schema.json`의 JSON 스키마에 맞춘 것이라고 적는다.

## 핵심
1. 저장소 설정 파일은 `renovate.json`, `renovate.jsonc`, `renovate.json5`, `.github/`·`.gitlab/` 아래의 같은 이름들, `.renovaterc` 계열, `package.json`의 `renovate` 절 가운데 하나에 둔다. `configFileNames`에 적은 파일을 먼저 보고, 목록 순서대로 찾다가 처음 찾은 것에서 멈춘다. `package.json`에 두는 것은 폐기 예정이다(Locations for configuration filenames).
2. `.json` 파일과 확장자 없는 설정 파일에서 JSONC를 받는다. 주석을 달려면 `.json5`보다 `.jsonc`를 권한다(같은 절의 Note).
3. Renovate는 `baseBranchPatterns`를 지정해도 저장소 기본 브랜치의 설정을 쓰고, 각 기준 브랜치 안의 설정은 읽지 않는다(같은 절). 이 문장은 저장소 자신의 설정 파일에 관한 것이다. 프리셋 파일을 어느 브랜치에서 읽는지는 [[공유 설정 프리셋(Renovate)]]이 따로 적는다.
4. 「Locations for configuration filenames」 절은 공유 프리셋이 「JSON과 JSON5」 형식으로 된다고 적는다. [[공유 설정 프리셋(Renovate)]]은 JSON, JSONC, JSON5라고 적어 두 쪽이 다르다(같은 절).
5. `extends`: 쓰거나 확장할 설정 프리셋. 범위는 any, 형식은 문자열 배열, 환경 변수는 `RENOVATE_EXTENDS`, 기본값은 `[]`이다(extends).
6. `ignorePresets`: 무시할 프리셋 목록이며 `extends` 안에 중첩된 것도 포함한다. 범위는 any, 형식은 문자열 배열, 환경 변수는 `RENOVATE_IGNORE_PRESETS`, 기본값은 `[]`이다. 복잡한 프리셋을 확장하되 그 안의 하위 프리셋 일부를 빼고 싶을 때 쓴다(ignorePresets).

## 어디에 쓸까
- aind#202(하위 저장소가 자기 Renovate 규칙을 둘 자리): 「Renovate는 기본 브랜치의 설정을 쓴다」와 「`ignorePresets`로 확장한 프리셋을 뺀다」의 근거.
- [[Renovate GitHub App 실행]]
