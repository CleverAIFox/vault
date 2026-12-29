---
type: source
created: 2026-12-29
area: [security, design]
subject: [ccs/security-and-privacy]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developers.google.com/identity/siwg/best-practices
creator: [Google]
claim: Sign in with Google은 인증 범위(email, profile, openid)만 요청하며, 서비스는 ID 토큰의 sub를 사용자 식별자로 저장하고 이메일은 식별자로 쓰지 말며, 다른 구글 권한은 필요한 때 따로 요청해야 한다.
checked: 2026-12-29
---
# 구글 로그인 권장사항(Google)

> 한 줄 요약: Sign in with Google을 붙일 때의 프로젝트 설정, 토큰 처리, 가입·연결 흐름 권장사항을 모은 구글 문서다.

## 출처
- 원제: Best Practices for Implementing Sign in with Google
- 저자·기관: Google for Developers(Google Identity)
- 판/날짜: "Last updated 2026-03-18 UTC."
- 읽은 곳: https://developers.google.com/identity/siwg/best-practices 의 Introduction, Integration milestone checklist, General best practices(Google Cloud project setup, Security & token handling, User experience)(2026-12-29 읽음). 플랫폼별 절(Android, iOS, Web)은 읽지 않았다.
- 종류: 공식 문서(구글 제품 문서). 구글 로그인의 동작과 권장의 근거로만 쓴다. 더 좋은 자료: 원자료다. sub와 email 클레임의 뜻은 [[구글 OIDC 식별자와 로그인 버튼 규정(Google)]]가 OpenID Connect 문서에서 이미 다룬다.

## 핵심
1. 이 문서는 인증만 다루고 인가는 범위 밖이다(Introduction).
2. Sign in with Google은 인증 범위(email, profile, openid)만 요청하므로 더 간단한 브랜드 검증(Brand Verification) 대상이다. 운영 앱이 이름과 로고를 보이려면 검증을 받아야 한다(Completing OAuth app verification).
3. 백엔드에서 ID 토큰을 늘 검증한다. 클라이언트가 보냈다는 것만으로 믿지 않는다(Integrate Google ID tokens with your backend).
4. sub는 모든 구글 계정에서 유일하고 안정적이며 재사용되지 않으므로 사용자 식별자로는 sub만 쓰고 계정 관리 시스템에 저장한다. 이메일로 기존 계정이 있는지 볼 수는 있지만, 한 계정이 시기마다 여러 이메일을 가질 수 있으므로 식별자로 쓰지 않는다(Use the sub claim).
5. 사용자가 계정을 지우면 앱이 받은 액세스 토큰과 리프레시 토큰을 모두 폐기해야 한다(Revoke tokens on account deletion).
6. 다른 구글 서비스(캘린더, 드라이브 등) 권한은 그 기능을 쓰려는 때에 따로 요청한다(Separate authentication from authorization).
7. 새 사용자는 첫 로그인 때 sub로 계정이 있는지 보고 없으면 만든다. 돌아온 사용자는 sub로 기존 계정을 찾는다(Frictionless sign-up, Streamlined sign-in).
8. 다른 방법(아이디·비밀번호 등)으로 가입한 사용자에게 「Sign in with Google」 버튼을 주어, 누르면 인증 흐름을 거쳐 구글 계정을 기존 프로필에 잇게 한다. 연결 해제도 제공하고, 해제할 때 토큰을 폐기하고 데이터베이스의 구글 연결을 지운다. 사용자 설정에 「연결된 계정」 칸을 둔다(Manage Social Sign-In Methods).
9. 테스트와 운영, 브랜드마다 구글 클라우드 프로젝트를 나누고, 플랫폼마다 OAuth 클라이언트를 따로 만든다. 동의는 프로젝트 단위라 사용자는 모든 플랫폼에서 한 번만 동의하면 된다(Google Cloud project setup).

## 어디에 쓸까
- CleverAIFox/aind#188 회원 체계: 구글 로그인으로 받는 정보의 범위(email, profile, openid)와 내부 계정을 sub에 잇는 규칙.
- [[구글 OIDC 식별자와 로그인 버튼 규정(Google)]]
