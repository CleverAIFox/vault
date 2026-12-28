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
url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/
creator: ["Cloudflare"]
claim: "Cloudflare 오류 1010은 브라우저 서명을 근거로 웹사이트 접근이 거부되었다는 뜻이며, pages.dev·workers.dev와 Pages 사용자 도메인에서는 Browser Integrity Check가 비브라우저로 보는 User-Agent 헤더가 흔한 원인 가운데 하나이고 이 검사는 끌 수 없으므로, 클라이언트가 앱을 밝히는 User-Agent를 보내야 한다."
checked: 2026-12-28
---
# Cloudflare 오류 1010(Cloudflare)

> 한 줄 요약: Cloudflare 오류 1010은 브라우저 서명을 근거로 웹사이트 접근이 거부되었다는 뜻이며, pages.dev·workers.dev와 Pages 사용자 도메인에서는 Browser Integrity Check가 비브라우저로 보는 User-Agent 헤더가 흔한 원인 가운데 하나이고 이 검사는 끌 수 없으므로, 클라이언트가 앱을 밝히는 User-Agent를 보내야 한다.

## 출처
- Cloudflare 지원 문서 「Error 1010」이다. 온라인판(쪽에 2026-10-24 갱신 표시)
- 읽은 곳: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/, 2026-12-28

## 핵심
1. 1010은 브라우저 서명을 근거로 접근이 거부되었다는 뜻이다 (https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/#error-1010-the-owner-of-this-website-has-banned-your-access-based-on-your-browsers-signature)
2. 흔한 원인은 사이트 주인이 클라이언트의 웹 브라우저를 근거로 막은 경우와, pages.dev·workers.dev·Pages 사용자 도메인에 Browser Integrity Check가 비브라우저로 보는 User-Agent(예: Python urllib 기본값)로 요청한 경우다 (https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/#common-causes)
3. 사이트 주인은 Browser Integrity Check를 끌 수 있지만 pages.dev·workers.dev·Pages 사용자 도메인에는 적용되지 않는다 (https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/#resolution)
4. 해결은 라이브러리 기본값 대신 앱을 밝히는 User-Agent(예: my-app/1.0)를 보내는 것이고, 브라우저 User-Agent를 흉내 낼 필요는 없다 (https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/#requests-to-pages-projects-or-workersdev)
5. 1xxx 오류는 응답 HTML 본문에 나오고, 1010의 HTTP 상태 코드는 403이다 (https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.
- 이 쪽은 원인 목록에서 일반 원인을 사이트 주인이 브라우저를 근거로 막은 것으로 적고, Browser Integrity Check는 pages.dev·workers.dev·Pages 사용자 도메인의 경우에만 이름으로 든다. 해결 절에서는 사이트 주인이 Browser Integrity Check를 끌 수 있다고 적는다(이 세 호스트는 빼고). [[Browser Integrity Check(Cloudflare)]]도 함께 본다.

## 어디에 쓸까
- 실패 기록 [[로컬 Worker 시험이 Cloudflare 1010 차단을 못 잡음]]의 근거(vault#213).
