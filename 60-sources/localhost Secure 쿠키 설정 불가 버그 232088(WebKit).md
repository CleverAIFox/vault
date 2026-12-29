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
url: https://bugs.webkit.org/show_bug.cgi?id=232088
creator: [WebKit 프로젝트]
claim: Safari(WebKit)는 http://localhost에서 Secure 속성이 붙은 쿠키를 저장하지 않으며, 2026-04의 WebKit 커밋은 그 고침의 한 부분일 뿐이라 이 버그는 2026-12-29에 열린 상태(NEW)다.
checked: 2026-12-29
---
# localhost Secure 쿠키 설정 불가 버그 232088(WebKit)

> 한 줄 요약: Safari가 http://localhost에서 Secure 쿠키를 받지 않는다는 WebKit 공식 버그 기록이다.

## 출처
- 원제: Bug 232088 - Unable to set Secure cookie for localhost
- 저자·기관: WebKit Bugzilla. 2021-10-21에 올라왔다. 댓글은 WebKit·Apple 쪽 참여자(John Wilander, Sam Sneddon, Karl Dubost 등)와 외부 사용자가 썼다.
- 판/날짜: 상태 NEW, 심각도 Major, 버전 Safari 15, 구성 요소 Page Loading(2026-12-29에 읽은 쪽 기준).
- 읽은 곳: https://bugs.webkit.org/show_bug.cgi?id=232088 본문, 댓글 6·7·17~19·22·23, 상태 칸(2026-12-29 읽음)
- 종류: 공식 버그 기록(브라우저 엔진 프로젝트의 이슈 추적기). 이 엔진의 동작과 고침 상태의 근거로만 쓴다. 표준이 무엇을 요구하는지의 근거로 쓰지 않는다. 더 좋은 자료: 버그 기록이 원자료다.

## 핵심
1. 처음 보고는 Node Express 서버가 localhost:3000에서 `Secure`·`HttpOnly` 쿠키를 설정할 때 다른 브라우저에서는 저장되고 Safari에서는 저장되지 않는다는 것이다(본문).
2. 댓글 6(John Wilander)은 Secure 쿠키는 안전하지 않은 쪽에서 받지 않는다고 답했다. 댓글 7(Sam Sneddon)은 다른 브라우저는 localhost를 안전한 문맥으로 다룬다는 점에서 다르다고 적었다.
3. 댓글 17~19는 `HttpOnly` 없이 `Secure`만 있어도 같은 일이 생긴다고 적고 제목을 줄였다. 댓글 19의 시험(http://localhost:8000, `Set-Cookie: securecookie=testvalue; Secure; Path=/`)에서 Firefox와 Chrome은 쿠키를 저장하고 Safari는 저장하지 않았다.
4. 댓글 22는 커밋 310542@main으로 풀렸는지 묻는다. 댓글 23(2026-04-20)은 그 커밋이 고침의 한 부분이고, Darwin 네트워크 쿠키 저장소도 바꾸는 중이며, 이 커밋만으로는 loopback 호스트의 Secure 쿠키가 제대로 동작하지 않는다고 적는다. 커밋 요약줄(「Add support for Secure cookies for loopback hostnames」)은 버그 281149 댓글 4가 적었다.
5. 2026-12-29에 읽은 상태는 NEW다. 어느 Safari 판에서 고쳐지는지는 이 기록에 없다(확인 필요).
6. 이 기록은 `__Host-`·`__Secure-` 접두어 쿠키를 따로 다루지 않는다.

## 이 기기에서 확인한 것
- 사용자가 이 기기에서 확인(vault#242): Safari 27.3에서 http://localhost의 접두어 없는 `Secure` 쿠키는 저장되었고, `__Host-`·`__Secure-` 접두어 쿠키는 거절되었다. 자료가 말한 사실이 아니라 사용자의 확인이다. 이 버그 기록의 상태(NEW)와 어떻게 맞물리는지는 확인 필요다.

## 어디에 쓸까
- aind#78: Safari로 개발할 때의 안내(http://localhost의 쿠키 속성)
- [[HTTP 쿠키]], [[쿠키 HTTP 상태 관리 메커니즘 개정 초안(draft-ietf-httpbis-rfc6265bis-22)]], [[localhost 보안 출처 판정 불일치 버그 281149(WebKit)]]
