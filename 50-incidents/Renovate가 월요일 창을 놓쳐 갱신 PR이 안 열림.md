---
type: incident
created: 2026-12-27
area: [configuration, maintenance]
subject: [ccs/software-and-its-engineering]
tags: []
detected_by: human
project: []
prevented_by: ["https://github.com/CleverAIFox/aind/issues/36", "https://github.com/CleverAIFox/aind/blob/main/.github/workflows/renovate-heartbeat.yml"]
derives_from: []
---
# Renovate가 월요일 창을 놓쳐 갱신 PR이 안 열림

> 한 줄 요약: Renovate의 일정이 "월요일 오전 9시 전"인데 07:00 KST 예약 실행이 실제로는 09:50에 돌아, 그 주의 uv 0.14 갱신 PR이 열리지 않았다.

## 무슨 일이 있었나(시간순)
- `renovate.json`의 일정은 `"schedule": ["before 9am on monday"]`(Asia/Seoul)이었고, 워크플로는 매일 07:00 KST에 예약돼 있었다.
- 2026-12-21(월) 이후 실제 실행 시각: 월 09:50, 화 11:56, 수 10:52 KST.
- 2026-12-23: 저장소 정리 이슈 CleverAIFox/aind#16에서 uv 0.14 PR이 안 열린 것을 확인했다. 대시보드 aind#14에 "Awaiting Schedule"로 남아 있었다.

## 영향
- uv 0.14 갱신이 한 주 밀릴 뻔했다. renovatebot/github-action v48.0.4도 같았다.

## 원인(왜 다섯 번)
1. 왜 PR이 안 열렸나: 월요일 실행이 일정 창(09:00 전)을 50분 놓쳤다.
2. 왜 놓쳤나: GitHub Actions의 예약 실행이 정한 시각보다 몇 시간씩 늦게 돌았다.
3. 왜 늦는 것이 문제가 됐나: 예약 시각(07:00)과 창의 끝(09:00) 사이 여유가 2시간뿐이고, 창이 주에 한 번이다.
4. 왜 예약이 늦었나: 「확인 필요」. GitHub 쪽 지연이라 기록에 원인이 없다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| 의존성 일정(`schedule`)을 없애 감지되면 바로 PR을 연다(aind#36, ADR-0007) | 장치 | 끝남 |
| 하트비트: 마지막 성공 실행이 36시간을 넘거나 워크플로가 꺼지면 실패해 알린다(`renovate-heartbeat.yml`) | 장치 | 끝남 |

## 배운 것
- 예약 실행 시각은 보장되지 않는다. 시각이 맞아야 동작하는 창을 두지 않는다.
