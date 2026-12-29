---
type: source
created: 2026-12-29
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://auth0.com/docs/secure/attack-protection/brute-force-protection
creator: [Auth0(Okta)]
claim: Auth0의 무차별 대입 보호는 한 IP 주소에서 한 사용자 식별자로 틀린 로그인이 기본 10번에 이르면 켜지고, 기본으로 그 IP에서 그 사용자로 하는 로그인만 막으며 계정 전체 잠금은 기본으로 꺼져 있다.
checked: 2026-12-29
---
# 무차별 대입 보호(Auth0)

> 한 줄 요약: Auth0가 한 IP에서 한 계정으로 반복된 로그인 실패에 어떻게 대응하는지와 그 기본값을 설명하는 공식 문서다.

## 출처
- 원제: About Brute-Force Protection; How to Enable and Configure Brute-Force Protection - Auth0 Docs
- 저자·기관: Auth0(Okta)
- 판/날짜: 두 쪽의 메타데이터에 validatedOn 10-13-2026이 있다.
- 읽은 곳: https://auth0.com/docs/secure/attack-protection/brute-force-protection 본문, https://auth0.com/docs/secure/attack-protection/brute-force-protection/configure 「Configure the brute force threshold」, 「Configure the IP AllowList」, 「Configure block settings」, 「Configure notifications」(2026-12-29 읽음). 둘째 쪽은 첫째 쪽의 「Next」 링크다.
- 종류: 공식 문서(제품 문서). 이 제품의 기본값과 동작의 근거로만 쓴다. 더 좋은 자료: 제품 기본값은 이 문서가 원자료다.

## 핵심
1. 무차별 대입 보호는 한 IP 주소에서 한 사용자 계정으로 여러 번 로그인에 실패할 때 Auth0가 어떻게 대응할지 정한다. 테넌트를 만들 때 기본으로 켜져 있고, 테넌트 관리자를 포함한 모든 사용자에게 적용된다(About).
2. 임계값은 한 IP 주소에서 한 사용자 식별자로 허용하는 틀린 로그인 횟수다. 기본은 10이고, 사용자 지정은 1~100이다. 임계값에 이른 뒤의 요청에는 HTTP 429 `too_many_attempts`로 답한다(Configure the brute force threshold).
3. 대응은 둘이다. 「Block Brute-force Logins」는 그 IP에서 그 사용자 식별자로 하는 로그인을 막고 기본으로 켜져 있다. 「Account Lockout」은 그 사용자 식별자로 하는 모든 로그인을 막고 기본으로 꺼져 있다(Configure block settings).
4. 차단 알림은 사용자에게 SMS나 메일로 간다. SMS는 식별자마다 한 시간에 1번, 메일은 IP 주소마다 한 시간에 1번까지다. 메일에는 차단을 푸는 링크가 있고, 메일 보안 도구가 링크를 미리 열어 차단이 풀리는 일을 막으려면 「Manual」로 바꿔 사용자가 버튼을 누르게 한다(Configure notifications).
5. 이 보호는 로그인 시도에만 적용된다. 차단된 식별자로도 새 사용자가 가입하고 인증 메일을 받을 수 있다(About).
6. IP AllowList에 있는 주소는 이 보호에서 빠진다(Configure the IP AllowList).

## 어디에 쓸까
- aind#78·aind#188: 시도 제한을 「계정」과 「계정과 IP 조합」 가운데 무엇으로 셀지 견줄 한 제품의 사례.
- [[계정 잠금]], [[의심 IP 제한(Auth0)]]
