---
type: source
created: 2026-12-29
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc7009
creator: [T. Lodderstedt, S. Dronia, M. Scurtescu]
claim: OAuth 2.0 인가 서버는 리프레시 토큰의 폐기를 반드시 지원하고 액세스 토큰의 폐기를 지원해야 하며(SHOULD), 클라이언트가 HTTPS POST로 토큰을 보내면 그 토큰을 즉시 무효로 하고, 성공했거나 토큰이 무효여도 HTTP 200으로 답한다.
checked: 2026-12-29
---
# OAuth 2.0 토큰 폐기(RFC 7009)

> 한 줄 요약: 클라이언트가 더는 필요 없는 리프레시 토큰이나 액세스 토큰을 인가 서버에 알려 무효로 하게 하는 폐기 엔드포인트를 정한 IETF 표준이다.

## 출처
- 저자·기관: T. Lodderstedt(Ed., Deutsche Telekom AG), S. Dronia, M. Scurtescu(Google). IETF
- 판/날짜: RFC 7009, Standards Track, 2013년 8월
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc7009.txt 의 1절~3절(2026-12-29 읽음). 4절(IANA)과 5절(보안 고려)은 읽지 않았다
- 종류: 표준. 더 좋은 자료: 원자료다. 이 문서가 보충하는 핵심 규격은 [[OAuth 2.0 인가 프레임워크(RFC 6749)]]다

## 핵심
1. 폐기 요청은 실제 토큰과, 해당하면 같은 인가 그랜트에 기반한 다른 토큰과 그랜트 자체를 무효로 한다(1절).
2. 사용자가 로그아웃하거나 신원을 바꾸거나 앱을 지울 때 클라이언트가 토큰을 무효로 할 수 있게 한다. 사용자가 모르는 유효한 그랜트가 남는 상황과 버려진 토큰의 악용을 막는다(1절).
3. 구현은 리프레시 토큰 폐기를 반드시(MUST) 지원하고, 액세스 토큰 폐기를 지원해야(SHOULD) 한다(2절).
4. 클라이언트는 폐기 엔드포인트에 HTTP POST를 보낸다. 엔드포인트는 HTTPS URL이어야 한다(MUST). 본문은 `application/x-www-form-urlencoded`로 `token`(필수)과 `token_type_hint`(선택, `access_token` 또는 `refresh_token`)를 담는다. 클라이언트 인증 정보도 함께 보낸다(2절, 2.1절).
5. 인가 서버는 기밀 클라이언트면 클라이언트 인증을 확인하고 그 토큰이 요청한 클라이언트에 발급됐는지 확인한 뒤 토큰을 무효로 한다. 무효화는 즉시 일어나지만 실제로는 서버 사이 전파 지연이 있을 수 있다. 클라이언트는 200 응답을 받은 뒤 그 토큰을 쓰면 안 된다(2.1절).
6. 리프레시 토큰을 폐기하고 서버가 액세스 토큰 폐기를 지원하면, 같은 그랜트의 액세스 토큰도 모두 무효로 해야 한다(SHOULD). 액세스 토큰을 폐기할 때는 리프레시 토큰도 폐기할 수 있다(MAY)(2.1절).
7. 응답은 폐기에 성공했거나 무효한 토큰을 보냈을 때 HTTP 200이다. 무효 토큰은 오류가 아니다. 클라이언트가 처리할 방법이 없고 목적은 이미 이뤄졌기 때문이다(2.2절).
8. 추가 오류 코드는 `unsupported_token_type`이다. 서버가 503으로 답하면 클라이언트는 토큰이 아직 있다고 보고 적당히 기다린 뒤 다시 시도할 수 있다(2.2.1절).
9. 자체 포함형(self-contained) 액세스 토큰은 즉시 폐기에 별도의 백엔드 연동이 필요하다. 대안으로 수명이 짧은 액세스 토큰을 쓰는 설계를 든다(3절).

## 어디에 쓸까
- aind#188 회원 체계 초안(ADR-0024 제안)의 근거로, 탈퇴와 로그아웃 때 외부 로그인 제공자의 토큰을 폐기하는 절차의 표준으로 쓴다. Google은 `https://oauth2.googleapis.com/revoke`를, 카카오는 연결 해제 API를 쓴다([[OAuth 웹 서버 앱 리디렉션 URI 규칙(Google)]], [[카카오 로그인 REST API(카카오)]]). 노트를 쓰게 한 이슈는 vault#251이다.
