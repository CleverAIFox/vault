---
type: incident
created: 2026-12-30
area: [testing, configuration]
subject: [ccs/software-and-its-engineering]
tags: []
detected_by: human
project: []
prevented_by: ["https://github.com/CleverAIFox/ptah/pull/83", "https://github.com/CleverAIFox/aind/pull/200"]
derives_from: ["[[프로젝트 참조와 tsconfig 설명서(TypeScript)]]"]
---
# 타입 검사가 아무 파일도 보지 않아 화면 오류가 main에 남음

> 한 줄 요약: ptah 화면 코드의 타입 오류(TS2345)가 PR 검사를 통과해 main에 남았다. CI와 `just check`의 `tsc --noEmit`가 Vite식 프로젝트 참조 구성(루트 `"files": []`)에서 아무 파일도 검사하지 않았고, 앱을 빌드하는 릴리스 준비에서야 드러났다.

## 무슨 일이 있었나(시간순)
- 2026-12-28: CleverAIFox/ptah#63이 화면을 다시 만들며 알림 함수 `say(text, can = false)`를 두었다. 일이 끝날 때 `say(j.message, j.code === 0 && ...)`로 참거짓을 넘겼고, 이때는 타입이 맞았다.
- 2026-12-29: CleverAIFox/ptah#67이 알림의 두 번째 인자를 되돌리기 번호(`undo?: number`)로 바꿨다. 일이 끝날 때의 호출은 참거짓을 그대로 넘겨 타입 오류가 생겼다. 이 병합 커밋(946d351e)의 `node` 검사는 성공했다. 그 검사의 타입 검사 단계는 `pnpm exec tsc --noEmit`였다.
- 2026-12-29: 그 뒤 ptah#83이 병합되기 전까지 main에 커밋 13개(PR ptah#68, #70~#72, #74~#82)가 같은 검사를 지나 더해졌다.
- 2026-12-29: `v1.0.0-rc.4`를 만들려고 로컬에서 앱을 빌드하자(`tsc -b && vite build`) `src/App.tsx(135,22): error TS2345`로 멈췄다(ptah#83 본문). #63 뒤로 앱을 빌드한 적이 없었다. 빌드는 사용자 지시로 돌렸고, 누가 오류를 보았는지는 기록에 없다(「확인 필요」). 훅, CI, 코드 검토가 아닌 손으로 돌린 빌드에서 드러났으므로 detected_by는 네 값 가운데 가장 가까운 human으로 적었다.
- 2026-12-29 14:32Z: 템플릿 쪽 이슈 CleverAIFox/aind#197이 열렸다.
- 2026-12-29 14:41Z: CleverAIFox/ptah#83이 병합됐다. 잘못된 인자를 빼고, 화면 `test` 스크립트가 `tsc -b --noEmit`를 먼저 돌게 했다.
- 2026-12-30: CleverAIFox/aind#200이 병합돼 템플릿의 `node.yml`과 justfile `check-node`를 `tsc -b --noEmit`로 바꿨다(aind#197 닫힘).

## 영향
- 타입 오류가 PR 여러 개를 지나는 동안 main에 남았다.
- 그 사이 화면은 일이 끝날 때마다 번호가 없는 「되돌리기」 단추를 보였다(ptah#83 본문). 이 단추를 눌렀을 때 무슨 일이 있었는지는 기록에 없다(「확인 필요」).
- 릴리스로 사용자에게 나간 판은 없다. 빌드가 멈춰 rc.4를 만들기 전에 드러났다.

## 원인(왜 다섯 번)
1. 왜 오류가 main에 남았나: PR 검사의 타입 검사가 오류를 보고하지 않았다.
2. 왜 보고하지 않았나: ptah `frontend/tsconfig.json`은 Vite 기본처럼 `"files": []`와 `references`(tsconfig.app.json, tsconfig.node.json)만 둔다. `tsc`는 `--build` 없이는 참조한 프로젝트를 빌드하지 않고, `files`를 주면 `include`의 기본값이 빈 목록이다([[프로젝트 참조와 tsconfig 설명서(TypeScript)]] 핵심 1, 3, 4). 그래서 `tsc --noEmit`는 화면 코드를 하나도 보지 않고 통과했다.
3. 왜 그 명령이었나: 템플릿(aind)의 Node 검사가 `tsc --noEmit`를 썼고, ptah의 `node.yml`과 justfile `check-node`는 템플릿 줄 그대로였다. 템플릿에는 참조 구성에서 타입 오류를 잡는지 보는 시험이 없었다(aind#200이 더함).
4. 왜 다른 곳에서 잡히지 않았나: 참조를 따라 검사하는 `tsc -b`는 앱 빌드(`build` 스크립트)에만 있었다. #63 뒤로 앱 빌드를 하지 않아 그 길이 돌지 않았다.
5. 왜 몰랐나: 검사가 「0개를 보고 통과」해도 성공과 구별되지 않는다. 검사가 실제로 파일을 보는지 확인한 적이 없었다. aind#200이 다른 검사에서 같은 꼴 셋을 찾아 aind#199로 남겼다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| 화면 `test` 스크립트가 `tsc -b --noEmit`를 먼저 돈다. 고치기 전 App.tsx로는 TS2345로 실패함을 확인했다(ptah#83) | 장치 | 끝남(2026-12-29 병합) |
| 템플릿 `node.yml`과 `check-node`를 `tsc -b --noEmit`로 바꾸고, 참조 구성과 참조 없는 구성에 타입 오류를 넣어 넷 모두 실패하는지 보는 시험(`test_node_type_check_catches_errors`)을 더한다(aind#200) | 장치 | 끝남(2026-12-30 병합) |
| 다른 검사의 「0개 보고 통과」 셋(pyright, Node test 스크립트 없음, 강제 종료 시나리오 없음)을 고친다(aind#199) | 장치 | 안 끝남(0.10.0) |

## 배운 것
- 검사가 통과했다는 것과 검사가 무언가를 보았다는 것은 다르다. 검사를 들일 때 일부러 틀린 것을 넣어 실패하는지 본다.
- 빌드와 검사가 다른 명령(`tsc -b`와 `tsc --noEmit`)을 쓰면 둘이 보는 범위가 다를 수 있다. 검사는 빌드와 같은 범위를 본다.
- 관련 실패 기록: [[로컬 Worker 시험이 Cloudflare 1010 차단을 못 잡음]](시험이 실제 길을 돌지 않음).
