---
type: source
created: 2026-12-29
area: [security, construction]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://auth0.com/docs/manage-users/user-accounts/user-account-linking/link-user-accounts
creator: [Auth0(Okta)]
claim: Auth0에서 사용자 계정을 손으로 연결할 때는 연결이 일어나기 전에 두 계정 모두 인증을 요구해야 악의적인 사용자가 정상 계정에 접근하지 못한다.
checked: 2026-12-29
---
# 사용자 계정 연결(Auth0)

> 한 줄 요약: Auth0 제품에서 여러 IdP의 사용자 계정을 하나로 연결하는 방법(Action과 외부 연결 앱, Management API, Auth0.js)을 적은 제품 문서다.

## 출처
- 원제: Link User Accounts
- 저자·기관: Auth0(Okta)
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: https://auth0.com/docs/manage-users/user-accounts/user-account-linking/link-user-accounts 의 머리말, Action with external linking application, Management API 절(2026-12-29 읽음). 예제 코드는 훑어만 봤다.
- 종류: 공식 문서(Auth0 제품 문서). Auth0 제품의 동작과 권장의 근거로만 쓴다. 더 좋은 자료: 연결 전 인증의 일반 규칙은 [[NIST SP 800-63C-4]] 3.8.1이 표준으로 정하므로 일반 근거로는 그것을 쓴다.

## 핵심
1. 계정 연결은 Action과 외부 연결 앱, Auth0 Management API, Auth0.js 라이브러리로 할 수 있고, 쓸 수 있는지는 요금제에 따라 다르다(머리말).
2. 손으로 하는 연결은 모두 사용자에게 자격 증명을 넣게 해야 한다. 연결 전에 두 계정 모두 인증을 요구해야 악의적인 사용자가 정상 계정에 접근하지 못한다(Action with external linking application).
3. 흐름 예: Action이 연결 후보 계정을 찾고, 외부 연결 앱이 연결할 계정의 자격 증명으로 인증하게 한 뒤, Action이 돌려받은 토큰을 검증하고 Management API로 연결한다. 연결 뒤 기본(primary) 사용자는 자동으로 바뀌지 않으므로 Action 코드에서 바꾼다(같은 절).
4. Management API의 연결 엔드포인트는 두 가지로 쓴다. 사용자가 시작하는 클라이언트 쪽 연결은 `update:current_user_identities` 범위의 액세스 토큰으로, 지금 로그인한 사용자의 정보만 바꿀 수 있다. 서버 쪽 연결은 `update:users` 범위의 토큰으로 어떤 사용자든 바꿀 수 있어 서버 코드에서만 쓴다. 두 경우 모두 기본 계정의 user_id와 RS256으로 서명된 보조 계정의 ID 토큰(또는 보조 계정의 provider와 user_id)을 낸다(Management API).

## 어디에 쓸까
- CleverAIFox/aind#188 회원 체계: 연결 전 두 계정 인증의 제품 구현 사례. 일반 규칙은 [[NIST SP 800-63C-4]].
