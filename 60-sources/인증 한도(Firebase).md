---
type: source
created: 2026-12-30
area: [security]
subject: [ccs/security-and-privacy]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://firebase.google.com/docs/auth/limits
creator: [Google(Firebase)]
claim: Firebase Authentication은 인증 메일을 종류마다 하루 한도로 묶고(Spark 요금제에서 주소 확인 1000통, 주소 변경 1000통, 비밀번호 재설정 150통, 이메일 링크 로그인 5통), 새 계정 만들기를 접속 주소마다 1시간 100개로 제한한다.
checked: 2026-12-30
---
# 인증 한도(Firebase)

> 한 줄 요약: Firebase Authentication의 작업별 빈도 한도(계정 만들기, 메일·링크 보내기, 전화 로그인, API 호출)를 요금제별로 적은 공식 문서다.

## 출처
- 원제: Firebase Authentication Limits
- 저자·기관: Google(Firebase)
- 판/날짜: 쪽에 「Last updated 2026-12-18 UTC」가 있다.
- 읽은 곳: https://firebase.google.com/docs/auth/limits 전체(Daily instrumentless usage limits, Account creation and deletion limits, Account limits, Email sending limits, Email link generation limits, Phone number sign-in limits, Verification SMS sending limits, Identity Toolkit API limits, Token service API limits)(2026-12-30 읽음)
- 종류: 공식 문서(제품 문서). 이 제품의 한도의 근거로만 쓴다. 더 좋은 자료: 제품 한도는 이 문서가 원자료다.

## 핵심
1. 한도는 고객마다 적용되고 예고 없이 바뀔 수 있으며, 의심스러운 트래픽을 보이는 계정에는 남용 방어가 경고 없이 켜질 수 있다. 더 높은 한도가 필요하면 적어도 2주 전에 지원팀에 연락하라고 한다(머리말).
2. 새 계정 만들기는 접속 주소마다 1시간 100개다. 콘솔에서 이 한도를 잠시 늘리도록 예약할 수 있다(Account creation and deletion limits).
3. 메일 보내기 한도(Spark / Blaze): 주소 확인 메일 하루 1000 / 100,000통, 주소 변경 메일 하루 1000 / 10,000통, 비밀번호 재설정 메일 하루 150 / 10,000통, 이메일 링크 로그인 메일 하루 5 / 25,000통이다. 이 절의 한도는 사용자 수에 따라 늘어난다고 적혀 있다(Email sending limits).
4. 이메일 링크 로그인 메일 한도는 최근에 바뀌었고, 5통을 넘기려면 결제 수단을 더해야 한다(Email sending limits의 Note).
5. 메일 없이 링크만 만드는 한도는 따로 있다. Spark에서 주소 확인 링크 하루 10,000개, 비밀번호 재설정 링크 1500개, 로그인 링크 20,000개다(Email link generation limits).
6. 전화 인증: 확인 요청은 접속 주소마다 1시간 150번, 한 전화번호로 보내는 확인 SMS는 4시간에 5통(바뀔 수 있음)이다(Phone number sign-in limits, Verification SMS sending limits).
7. `fetchProvidersForEmail()`·`fetchSignInMethodsForEmail()`이 쓰는 `createAuthURI`는 접속 주소마다 1시간 120번이다(Identity Toolkit API limits).

## 내 생각
- 메일 한도를 「프로젝트 전체 하루 몇 통」으로 읽기 쉽지만, 문서는 세는 단위를 명시하지 않고 사용자 수에 따라 늘어난다고만 한다. 「프로젝트 전체 고정 한도」라고 쓰려면 다른 근거가 필요하다(확인 필요).

## 어디에 쓸까
- aind#191, aind#192(회원 체계의 메일 보내기 제한): 「Firebase는 메일 종류마다 하루 한도를 두고, 계정 만들기는 접속 주소마다 1시간 100개」의 근거. 이 제품의 사실로만 쓴다.
