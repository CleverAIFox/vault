---
type: source
created: 2026-12-28
area: ["operations", "security"]
subject: ["ccs/networks", "ccs/security-and-privacy"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developers.cloudflare.com/waf/tools/browser-integrity-check/
creator: ["Cloudflare"]
claim: "Cloudflare Browser Integrity Check는 스패머가 흔히 악용하는 HTTP 헤더를 찾아 접근을 거부하고 User-Agent가 없거나 비표준인 방문자에게 챌린지를 걸며, 기본으로 켜져 있고 pages.dev·workers.dev에서는 끌 수 없다."
checked: 2026-12-28
---
# Browser Integrity Check(Cloudflare)

> 한 줄 요약: Cloudflare Browser Integrity Check는 스패머가 흔히 악용하는 HTTP 헤더를 찾아 접근을 거부하고 User-Agent가 없거나 비표준인 방문자에게 챌린지를 걸며, 기본으로 켜져 있고 pages.dev·workers.dev에서는 끌 수 없다.

## 출처
- Cloudflare WAF 문서의 「Browser Integrity Check」다. 온라인판(쪽에 2026-12-17 갱신 표시)
- 읽은 곳: https://developers.cloudflare.com/waf/tools/browser-integrity-check/, 2026-12-28

## 핵심
1. 스패머가 가장 흔히 악용하는 HTTP 헤더를 찾아 페이지 접근을 거부한다 (https://developers.cloudflare.com/waf/tools/browser-integrity-check/)
2. User-Agent가 없거나 악성 봇·크롤러가 흔히 쓰는 비표준 User-Agent인 방문자에게 챌린지를 건다 (https://developers.cloudflare.com/waf/tools/browser-integrity-check/)
3. 기본으로 켜져 있다 (https://developers.cloudflare.com/waf/tools/browser-integrity-check/)
4. *.pages.dev, *.workers.dev 같은 Cloudflare 관리 영역의 호스트 이름에서는 늘 켜져 있고 끌 수 없다 (https://developers.cloudflare.com/waf/tools/browser-integrity-check/)
5. 자동 클라이언트가 오류 1010으로 막히면 앱을 밝히는 User-Agent를 보내게 설정하고, 브라우저를 흉내 낼 필요는 없다 (https://developers.cloudflare.com/waf/tools/browser-integrity-check/)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.

## 어디에 쓸까
- 실패 기록 [[로컬 Worker 시험이 Cloudflare 1010 차단을 못 잡음]]의 근거(vault#213).
