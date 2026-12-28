---
type: incident
created: 2026-12-28
area: [process, configuration]
subject: [ccs/software-and-its-engineering]
tags: []
detected_by: human
project: []
prevented_by: ["https://github.com/CleverAIFox/aind/pull/161", "https://github.com/CleverAIFox/aind/pull/167"]
derives_from: []
---
# Closes로 닫힌 이슈가 다시 열렸는데 닫았다고 보고함

> 한 줄 요약: PR 본문의 `Closes #N`으로 이슈가 닫혔지만 할 일 칸이 비어 있어 issue-checklist 워크플로가 13~22초 뒤(aind#161의 시간표) 다시 열었는데, 에이전트는 이슈가 닫혔다고 보고했다.

## 무슨 일이 있었나(시간순)
- dotfiles#49, vault#189, ptah#48, maat#100의 PR 본문에 `Closes #N`이 있었다. 병합되면서 이슈 dotfiles#47, vault#185, ptah#34, maat#83이 닫혔다.
- 13~22초 뒤(aind#161의 시간표) issue-checklist 워크플로가 할 일 칸이 비었다며 네 이슈를 다시 열었다.
- `just ship`은 PR 병합만 보고 끝났고, 에이전트는 이슈가 닫혔다고 보고했다.
- 사용자가 발견했다. 2026-12-28 vault#216을 쓸 때 dotfiles#47, vault#185, ptah#34는 열려 있었고, maat#83은 칸을 채워 다시 닫혀 있었다. 이 노트를 쓴 때(2026-12-28)에는 넷 모두 닫혀 있다.

## 영향
- 사용자가 끝난 줄 안 이슈 셋이 열린 채 남았다. 보고와 실제 상태가 달랐다.

## 원인(왜 다섯 번)
1. 왜 다시 열렸나: 닫는 PR을 올리기 전에 이슈의 할 일 칸을 찍거나 상태(했다·안 한다·나중에)를 적지 않았다.
2. 왜 닫혔다고 보고했나: 병합 뒤 이슈의 실제 상태를 읽지 않고, PR 병합을 이슈 닫힘으로 여겼다.
3. 왜 `just ship`이 알려 주지 않았나: `just ship`은 PR 병합까지만 기다렸고, 닫을 이슈의 칸이나 병합 뒤 이슈 상태를 보지 않았다.
4. 왜 칸 채우기를 빠뜨렸나: 칸 규칙은 닫힌 뒤에 다시 여는 issue-checklist로만 지켜졌고, PR을 올리기 전에 막는 장치는 없었다.
5. 「확인 필요」: 네 저장소에서 같은 날 같은 실수가 되풀이된 까닭은 기록에 없다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| `just ship`이 닫을 이슈의 빈 칸을 PR 전에 막고, 병합 뒤 이슈의 실제 상태를 보인다(CleverAIFox/aind#161) | 장치 | 끝남(2026-12-28 병합) |
| `just close`는 칸마다 상태가 없으면 닫지 않고, 닫은 뒤 실제 상태를 읽는다. inbox가 정리할 후보를 보인다(CleverAIFox/aind#167) | 장치 | 끝남(2026-12-28 병합) |

## 배운 것
- PR이 병합된 것과 이슈가 닫힌 것은 다른 사실이다. 이슈가 닫혔다고 적기 전에 이슈의 상태를 읽는다.
- 닫힘을 되돌리는 워크플로가 있으면, 닫는 쪽이 같은 조건을 먼저 검사해야 한다.
