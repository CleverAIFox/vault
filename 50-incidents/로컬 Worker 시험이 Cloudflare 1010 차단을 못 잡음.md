---
type: incident
created: 2026-12-28
area: [testing, operations]
subject: [ccs/software-and-its-engineering, ccs/networks]
tags: []
detected_by: human
project: []
prevented_by: ["https://github.com/CleverAIFox/ptah/pull/53"]
derives_from: []
---
# 로컬 Worker 시험이 Cloudflare 1010 차단을 못 잡음

> 한 줄 요약: ptah 앱이 파이썬 `urllib`의 기본 User-Agent로 배포한 Cloudflare Worker(`*.workers.dev`)에 붙자 `403 error code: 1010`으로 막혔다. 시험은 모두 로컬 Worker(`wrangler dev --local`)에서 돌아 이 검사를 만나지 않았다.

## 무슨 일이 있었나(시간순)
- ptah는 원본을 Cloudflare Worker로 옮기면서 시험 538개를 모두 `wrangler dev --local`로 돌렸고, 모두 통과했다(CleverAIFox/vault#213, 보낸 곳 CleverAIFox/ptah).
- 배포한 뒤 앱이 실제 주소(`*.workers.dev`)에 처음 붙자 `403 error code: 1010`을 받았다.
- ptah PR #53이 앱이 `User-Agent: Ptah/1`을 보내게 하고, 보내는 머리를 직접 보는 시험(`backend/tests/integration/test_cloud.py::test_says_it_is_ptah`)을 더했다.

## 영향
- 배포 뒤 앱이 Worker에 붙지 못했다. 로컬 시험이 모두 통과했으므로 배포 전에는 알 수 없었다.

## 원인(왜 다섯 번)
1. 왜 막혔나: Cloudflare 문서는 1010을 「The owner of this website has banned your access based on your browser's signature」로 설명하고, 흔한 원인으로 `*.pages.dev`나 `*.workers.dev`에 Browser Integrity Check(BIC)가 브라우저가 아닌 클라이언트로 보는 User-Agent(예: 파이썬 `urllib`의 기본값)로 보낸 요청을 든다([[Cloudflare 오류 1010(Cloudflare)]]). 1010은 HTTP 상태 403과 함께 돌아온다([1xxx 오류 문서](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/)).
2. 왜 끌 수 없었나: Cloudflare가 관리하는 영역의 `*.pages.dev`, `*.workers.dev`는 BIC가 늘 켜져 있고 끌 수 없다([[Browser Integrity Check(Cloudflare)]]).
3. 왜 시험에서 못 잡았나: 시험이 로컬 Worker에서만 돌았고, 로컬에는 Cloudflare 가장자리의 이 검사가 없었다.
4. 왜 실제 주소 시험이 없었나: 배포 직후 실제 주소에 한 번 붙어 보는 단계를 밟지 않았다. 그 단계가 절차로 정해져 있었는지는 「확인 필요」.
5. 「확인 필요」: 누가 처음 1010을 보았는지는 기록에 없다. 실제 주소에 붙는 실행에서 드러났으므로 detected_by는 네 값(hook, ci, review, human) 가운데 가장 가까운 human으로 적었다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| 앱이 `User-Agent: Ptah/1`을 보내고, 보내는 머리를 직접 보는 시험을 둔다(CleverAIFox/ptah#53). Cloudflare 문서도 브라우저 흉내 대신 앱을 밝히는 User-Agent를 보내라고 한다 | 장치 | 끝남(병합) |
| 배포 직후 실제 주소에 한 번 붙어 보는 단계 | 습관 | 「확인 필요」: 절차로 정했는지 기록에 없다 |

## 배운 것
- 로컬 흉내(wrangler dev, 에뮬레이터)로만 시험하면 실제 서비스 가장자리의 검사(봇 차단, WAF)는 드러나지 않는다.
- 라이브러리 기본 User-Agent는 차단 대상일 수 있다. 자동 클라이언트는 자기를 밝히는 User-Agent를 보낸다.
