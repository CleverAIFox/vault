---
type: source
created: 2026-12-27
area: [security]
subject: [ccs/security-and-privacy]
tags: [company/apple]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://github.com/apple-oss-distributions/Security/blob/main/SecurityTool/macOS/security.1
creator: ["Apple"]
claim: macOS `security add-generic-password`는 `-a`(계정)와 `-s`(서비스)가 필수이고, `-w`를 명령 맨 끝에 두면 값을 물어 받으며 매뉴얼은 이 방식을 권한다. `-U`가 없으면 이미 있는 항목을 덮지 않는다.
checked: 2026-12-27
---
# 키체인 암호 넣기(macOS security)

> 한 줄 요약: macOS 매뉴얼 `security(1)`의 `add-generic-password`. 값을 명령줄에 적지 않고 묻게 하는 방법이 매뉴얼에 있다.

## 출처
- 저자·기관: Apple, macOS 매뉴얼 `security(1)`.
- 판: 이 맥(Darwin 27.3.0)에 깔린 매뉴얼. Apple 공개 소스 `SecurityTool/macOS/security.1`(main, 마지막 변경 2024-09-24)에도 `-w`의 같은 문장이 있다(2026-12-27 확인).
- 읽은 곳: `man security`의 `add-generic-password` 항목 전체(2026-12-27). 재현: `man security | col -b | grep -n -A32 "add-generic-password \["`.

## 핵심
1. 꼴: `add-generic-password [-h] [-a account] [-s service] [-w password] [options...] [-A|-T appPath] [keychain]`.
2. `-a` 계정 이름, `-s` 서비스 이름은 필수다. `-l` 라벨을 빼면 서비스 이름을 쓴다.
3. `-w password`: 넣을 암호. 명령 맨 끝에 두면 값을 묻고, 매뉴얼은 이를 권한다(recommended). `-p`는 `-w`와 같은 옛 선택지다.
4. `-U`: 항목이 있으면 갱신한다. 빼면 이미 있는 항목에 넣을 수 없다.
5. `-A`: 모든 앱이 경고 없이 읽게 한다. 매뉴얼은 안전하지 않다고 적는다. 기본으로는 항목을 만든 앱이 경고 없이 읽는다. `-T ""`로 그 기본 접근을 뺀다.
6. 키체인을 정하지 않으면 기본 키체인에 넣는다.

## 내 생각
- 값을 묻게 하면 셸 기록과 프로세스 목록에 값이 남지 않는다. 이것은 이 노트의 추론이고 매뉴얼에 적힌 말은 아니다.

## 어디에 쓸까
- aind ADR-0014(비밀값 목록과 주입), CleverAIFox/vault#167
