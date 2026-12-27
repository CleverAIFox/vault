---
type: source
created: 2026-12-26
area: [security, design]
subject: [ccs/security-and-privacy]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://developers.google.com/identity/openid-connect/openid-connect
creator: [Google]
claim: 구글 ID 토큰의 sub는 모든 구글 계정에서 유일하고 재사용되지 않으며 바뀌지 않으므로 사용자 키로 써야 하고 email은 키로 쓰면 안 된다. 구글 로그인 버튼은 표준 색 G 로고를 지키고 다른 소셜 로그인 버튼만큼 눈에 띄게 둬야 하며, 앱 검증을 받으려면 이 규정을 따라야 한다.
checked: 2026-12-26
---
# 구글 OIDC 식별자와 로그인 버튼 규정(Google)

> 한 줄 요약: 구글 OpenID Connect 문서의 ID 토큰 클레임·검증 절과, Sign in with Google 버튼 브랜딩 규정이다.

## 출처
- 저자·기관: Google for Developers(Google Identity)
- 판: OpenID Connect 쪽 "Last updated 2026-11-19 UTC", 브랜딩 쪽 "Last updated 2026-07-07 UTC"
- 읽은 곳(2026-12-26):
  - https://developers.google.com/identity/openid-connect/openid-connect: 머리말, ID 토큰 payload와 클레임 표, Validating an ID token 절. 서버 흐름 코드 예시와 Authentication URI parameters 표는 훑어만 봤다.
  - https://developers.google.com/identity/branding-guidelines: 본문 전체

## 핵심
1. `sub`: "An identifier for the user, unique among all Google Accounts and never reused." 한 계정이 시기마다 이메일을 여러 개 가질 수 있어도 `sub`는 바뀌지 않으므로 앱의 사용자 고유 키로 쓴다. 최대 255자, 대소문자를 구분하는 ASCII다(ID 토큰 클레임 표).
2. `email`은 계정에 유일하지 않을 수 있고 바뀔 수 있으므로 사용자 기록의 기본 식별자로 쓰지 않는다. 이메일 도메인으로 Google Workspace 조직 사용자를 가리지 말고 `hd` 클레임을 쓴다(같은 표, Warning 상자).
3. 버튼: 웹·앱은 이 규정을 따라야 앱 검증(app verification)을 마칠 수 있다. 구글 로그인 버튼은 다른 서드파티 로그인 버튼만큼은 눈에 띄어야 한다(크기와 시각적 무게가 비슷하게)(브랜딩 쪽 머리말, Branding Best Practices).

## ID 토큰 검증(Validating an ID token)
- 구글에서 직접 왔다는 것을 모르면 서버에서 모든 ID 토큰을 검증한다.
- 단계: Discovery 문서 `jwks_uri`의 인증서로 서명 확인, `iss`가 `https://accounts.google.com` 또는 `accounts.google.com`, `aud`가 앱의 클라이언트 ID, `exp`가 지나지 않음, 요청에 `hd`를 줬으면 `hd` 클레임 확인.
- tokeninfo 엔드포인트는 디버깅용이고, 운영에서는 공개 키를 받아 로컬에서 검증한다. 키는 자주 바뀌지 않으므로 HTTP 캐시 지시대로 캐시한다.
- ID 토큰은 HTTPS로만, POST 데이터나 요청 헤더로만 보낸다.
- 웹의 "Sign in with Google" 버튼은 Google Identity Services 라이브러리를, Android는 Credential Manager API를 쓰라고 머리말에 적는다.

## 버튼 브랜딩 규정
- 권장: Google Identity Services SDK가 그리는 버튼(늘 최신 규정을 따른다). 안 되면 HTML 버튼 생성기, 사전 승인 이미지(PNG·SVG, Light·Neutral·Dark, 사각·알약형), 직접 만든 버튼 순.
- 직접 만들 때: 비율을 지켜 G 로고가 늘어나지 않게 한다. 문구는 "Sign in with Google", "Sign up with Google", "Continue with Google"을 권하고 현지어 번역을 허용·권장한다. 구글 계정을 새로 만드는 것처럼 보이면 안 된다.
- 색(기본 상태): Light는 채움 #FFFFFF, 테두리 #747775 1px, 글자 #1F1F1F. Dark는 #131314, #8E918F, #E3E3E3. Neutral은 #F2F2F2, 테두리 없음, #1F1F1F. 글꼴은 Google Sans Medium 14/20.
- G 로고는 크기와 색을 바꿀 수 없고 표준 컬러 버전이 흰 바탕에 있어야 한다. 단색 G, 자작 아이콘, 옛 G 로고, 버튼 테두리와 글 없이 로고만 쓰기, "Google" 한 단어만 쓰기는 하지 말아야 할 예로 든다.
- 추가 범위는 기능을 쓰기 시작할 때 점진적 인가로 요청한다.

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0012(인증 스타터). 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
