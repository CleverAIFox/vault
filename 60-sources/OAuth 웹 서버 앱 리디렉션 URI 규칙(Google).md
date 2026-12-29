---
type: source
created: 2026-12-26
area: [security]
subject: [ccs/security-and-privacy]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developers.google.com/identity/protocols/oauth2/web-server
creator: ["Google"]
claim: Google OAuth 2.0 웹 서버 앱의 리디렉션 URI는 HTTPS여야 하고 원시 IP 호스트를 쓸 수 없지만 localhost와 localhost IP는 두 규칙에서 빠지며, 요청의 redirect_uri는 등록한 URI와 스킴·대소문자·끝 슬래시까지 정확히 같아야 한다.
checked: 2026-12-26
---
# OAuth 웹 서버 앱 리디렉션 URI 규칙(Google)

> 한 줄 요약: Google이 웹 서버 앱의 OAuth 리디렉션 URI에 거는 검증 규칙과, 테스트용 localhost 예외를 적은 공식 개발자 문서다.

## 출처
- 기관: Google(Google for Developers, Google Identity)
- 원제: Using OAuth 2.0 for Web Server Applications
- 판: 쪽 아래 "Last updated 2026-12-10 UTC."
- 읽은 곳: 위 URL의 웹 쪽(2026-12-26). 「Redirect URI validation rules」 절 전체, 클라이언트 만들기 절, 인가 요청의 `redirect_uri` 매개변수 설명, 오류 `redirect_uri_mismatch` 설명을 읽었다. 언어별 예제 코드와 증분 인가·토큰 취소 절은 훑기만 했다. 「Token revocation」 절(#tokenrevoke)과 증분 인가 절의 결합 인가 폐기 문단은 2026-12-29에 다시 읽었다(vault#251).

## 핵심
1. 스킴: 리디렉션 URI는 평문 HTTP가 아니라 HTTPS를 써야 한다. localhost URI(localhost IP 주소 URI 포함)는 이 규칙에서 빠진다(Redirect URI validation rules, Scheme).
2. 호스트: 원시 IP 주소를 쓸 수 없다. localhost IP 주소는 빠진다(Host).
3. 정확히 일치: 인가 요청의 `redirect_uri`는 Cloud Console Clients 쪽에 등록한 리디렉션 URI 가운데 하나와 정확히 같아야 하고, 아니면 `redirect_uri_mismatch` 오류가 난다. "the http or https scheme, case, and trailing slash ('/') must all match"(인가 요청 매개변수 표, `redirect_uri`).
4. 테스트에는 로컬 기계를 가리키는 URI(예: `http://localhost:8080`)를 등록할 수 있다. 문서의 예제는 모두 `http://localhost:8080`을 쓴다(클라이언트 만들기 절).

## 절별 요약
- 도메인: 호스트의 최상위 도메인은 공개 접미사 목록(public suffix list)에 있어야 한다. `googleusercontent.com`은 안 된다. URL 단축 도메인(예: goo.gl)은 앱이 그 도메인을 가진 경우만 되고, 그때도 경로에 `/google-callback/`이 있거나 `/google-callback`으로 끝나야 한다.
- userinfo: 쓸 수 없다.
- 경로: 경로 거슬러 오르기(`/..`, `\..`, 또는 그 URL 인코딩)를 쓸 수 없다.
- 쿼리: 열린 리디렉션(open redirect)을 담을 수 없다.
- 프래그먼트: 쓸 수 없다.
- 문자: 와일드카드 `*`, 인쇄할 수 없는 ASCII 문자, 잘못된 퍼센트 인코딩, NULL 문자(`%00`, `%C0%80` 등)를 쓸 수 없다.
- 용어 정의는 RFC 3986 3절을 따른다고 적는다.
- `redirect_uri_mismatch`는 폐기된 OOB(out-of-band) 흐름을 가리킬 때도 난다고 적는다.
- 웹 앱 유형으로 클라이언트를 만들면 PHP·Java·Python·Ruby·.NET 같은 서버 언어 앱은 승인된 리디렉션 URI를 지정해야 한다.

## 토큰 폐기(Token revocation 절)
- 사용자는 Google 계정 설정에서 앱의 접근을 직접 거둘 수 있다. 앱도 프로그램으로 접근을 거둘 수 있다. 문서는 사용자가 구독을 끊거나 앱을 지울 때, 앱에 필요한 API 자원이 크게 바뀌었을 때 프로그램 폐기가 중요하다고 적고, 제거 절차에 이 API 요청을 넣을 수 있다고 적는다.
- 요청: `https://oauth2.googleapis.com/revoke`에 토큰을 매개변수로 담아 보낸다(HTTP 예제는 `Content-type:application/x-www-form-urlencoded`의 POST).
- 토큰은 액세스 토큰이나 리프레시 토큰이다. 액세스 토큰에 대응하는 리프레시 토큰이 있으면 리프레시 토큰도 폐기된다.
- 응답: 성공하면 HTTP 200, 오류면 HTTP 400과 오류 코드다.
- Key Point: 폐기는 프로젝트에 부여된 모든 OAuth 2.0 범위(scope)를 없애고, 그 프로젝트에 등록된 모든 클라이언트에 발급된 액세스·리프레시 토큰을 무효로 한다.
- Note: 성공 응답 뒤에도 폐기가 완전히 효력을 내기까지 시간이 걸릴 수 있다.
- 결합 인가(증분 인가 절): 결합 인가를 나타내는 토큰을 폐기하면 그 인가의 모든 범위에 대한 접근이 한꺼번에 폐기된다.
- 이 동작의 표준은 [[OAuth 2.0 토큰 폐기(RFC 7009)]]다. RFC는 무효한 토큰에도 200을 돌려주라고 정하는데, Google 문서는 오류 조건에 400을 적는다. 무효 토큰에 Google이 무엇을 돌려주는지는 문서에 없다(「확인 필요」).

## 내 생각
- localhost 예외는 "HTTPS 아님"과 "IP 호스트"의 두 규칙에만 걸린다. 정확히 일치 규칙은 localhost에도 그대로라, 포트와 경로·끝 슬래시까지 등록 값과 맞아야 한다.
- [[카카오 앱 설정(카카오)]]도 `redirect_uri`가 등록 값과 완전히 같아야 한다고 적는다(프로토콜, 도메인, 경로, 끝 슬래시). 정확히 일치 규칙은 두 곳이 같다. 스킴은 다르다. 그 노트는 카카오가 HTTP와 HTTPS를 모두 받는다고 적고, Google은 localhost가 아니면 HTTPS만 받는다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0014(로그인)의 localhost 리디렉션. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
- aind#188 회원 체계 초안(ADR-0024 제안)의 근거로, 탈퇴 때 Google 토큰을 폐기하는 절차에 쓴다. 노트를 더하게 한 이슈는 vault#251이다.
