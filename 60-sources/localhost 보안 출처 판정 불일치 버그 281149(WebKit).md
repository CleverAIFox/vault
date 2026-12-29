---
type: source
created: 2026-12-29
area: [construction, security]
subject: [ccs/information-systems, ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://bugs.webkit.org/show_bug.cgi?id=281149
creator: [WebKit 프로젝트]
claim: WebKit은 localhost를 어떤 곳에서는 안전한 출처로, 쿠키와 혼합 콘텐츠에서는 안전하지 않은 곳으로 다르게 다루며, 이 불일치 버그는 2026-12-29에 다시 열린 상태(REOPENED)다.
checked: 2026-12-29
---
# localhost 보안 출처 판정 불일치 버그 281149(WebKit)

> 한 줄 요약: WebKit이 localhost를 안전한 곳으로 볼지 곳마다 다르게 판정한다는 WebKit 공식 버그 기록이다.

## 출처
- 원제: Bug 281149 - WebKit is inconsistent about whether localhost is a secure origin or not
- 저자·기관: WebKit Bugzilla. Sam Sneddon이 2024-10-09에 올렸다.
- 판/날짜: 상태 REOPENED, 우선순위 P2, 구성 요소 Page Loading, 마지막 수정 2026-12-02(2026-12-29에 읽은 쪽 기준).
- 읽은 곳: https://bugs.webkit.org/show_bug.cgi?id=281149 본문, 댓글 2~4, 상태 칸(2026-12-29 읽음)
- 종류: 공식 버그 기록(브라우저 엔진 프로젝트의 이슈 추적기). 이 엔진의 동작과 고침 상태의 근거로만 쓴다. 더 좋은 자료: 버그 기록이 원자료다.

## 핵심
1. 본문은 localhost가 안전한지에 관한 열린 버그 셋(171934 혼합 콘텐츠, 218980 loopback을 신뢰할 만한 URL로 다루기, 232088 localhost의 Secure 쿠키)을 묶는다.
2. 본문 시점에 `window.isSecureOrigin`은 참이지만 Secure 쿠키를 설정할 수 없고 혼합된 보안 콘텐츠도 불러올 수 없다고 적는다. 소스 코드에서 SecurityOrigin은 localhost를 「potentially trustworthy」로, MixedContentChecker는 안전하지 않은 곳으로, CookieJar는 Secure 쿠키를 HTTPS에서만 받게 한다고 예를 든다.
3. 댓글 3(2026-04-03)에 커밋 310542@main이 들어갔다고 기록된다. 댓글 4(2026-04-20)는 그 커밋이 버그 232088을 다룬 것으로 보이지만, 171934와 218980이 풀리지 않아 불일치는 남는다고 적는다.
4. 2026-12-29에 읽은 상태는 REOPENED다.

## 어디에 쓸까
- aind#78: Safari로 개발할 때의 안내
- [[localhost Secure 쿠키 설정 불가 버그 232088(WebKit)]]
