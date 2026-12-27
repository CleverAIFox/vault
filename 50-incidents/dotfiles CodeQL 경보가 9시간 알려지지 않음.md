---
type: incident
created: 2026-12-27
area: [security, operations]
subject: [ccs/software-and-its-engineering]
tags: []
detected_by: human
project: ["[[dotfiles]]"]
prevented_by: ["https://github.com/CleverAIFox/aind/pull/143"]
derives_from: []
---
# dotfiles CodeQL 경보가 9시간 알려지지 않음

> 한 줄 요약: 2026-12-27 dotfiles의 CodeQL 경보 3개(High 1)가 약 9시간 동안 어느 장치에도 잡히지 않았고, 사용자가 GitHub 화면에서 직접 찾았다. `just status`와 `just inbox`가 보안 경보를 읽지 않았기 때문이다.

## 무슨 일이 있었나(시간순)
- 2026-12-27 03:22(UTC): CodeQL이 `scripts/hermes-bench/bench.py`에서 경보 3개를 냈다. High 1개(`py/polynomial-redos`)와 Medium 2개(`py/http-response-splitting`)다.
- 그 뒤 약 9시간: 세션들이 `just status`와 `just inbox`를 여러 번 봤지만 경보는 어디에도 나오지 않았다.
- 사용자가 GitHub 저장소 화면의 보안 탭에서 경보를 찾았다(CleverAIFox/aind#142, dotfiles#43).
- 13:19: dotfiles#43에서 고쳐 경보 3개가 모두 fixed로 닫혔다.
- 13:26: CleverAIFox/aind#143이 병합돼 `just inbox`와 `just status`가 보안 경보를 보이게 됐다.

## 영향
- High 경보 하나가 생긴 뒤 고칠 때까지 약 10시간 열려 있었다. 밖에서 쓰인 흔적은 확인하지 않았다(확인 필요). `bench.py`는 로컬 측정용 스크립트다.

## 원인(왜 다섯 번)
1. 경보를 아무도 몰랐다: 세션이 보는 화면에 경보가 나오지 않았다.
2. 왜 나오지 않았나: `just status`와 `just inbox`는 이슈와 PR만 읽고 코드 검사·의존성·비밀값 경보를 읽지 않았다.
3. 왜 읽지 않았나: 두 명령을 만들 때 할 일의 출처를 이슈와 PR로만 정했다. 보안 경보는 GitHub가 따로 관리하는 목록이다.
4. 왜 다른 길로도 몰랐나: 경보 알림은 GitHub 화면과 메일로만 가고, 에이전트 세션은 그것을 보지 않는다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| `just inbox` 맨 앞에 High 이상 보안 경보, `just status`에 보안 경보 칸(CleverAIFox/aind#142, #143) | 장치 | 예 |

## 배운 것
- 할 일 목록은 이슈와 PR만이 아니다. GitHub가 따로 쌓는 목록(보안 경보 등)도 세션이 보는 화면에 넣어야 한다.
