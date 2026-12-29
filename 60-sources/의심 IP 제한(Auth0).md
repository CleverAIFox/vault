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
url: https://auth0.com/docs/secure/attack-protection/suspicious-ip-throttling
creator: [Auth0(Okta)]
claim: Auth0의 의심 IP 제한은 한 IP 주소가 여러 계정을 노려 하루에 너무 많이 로그인에 실패하거나 가입을 시도하면 그 IP의 다음 시도에 429로 답하며, 로그인과 가입을 따로 센다.
checked: 2026-12-29
---
# 의심 IP 제한(Auth0)

> 한 줄 요약: 한 IP 주소가 여러 계정을 빠르게 노릴 때 Auth0가 그 IP를 늦추는 동작을 설명하는 공식 문서다.

## 출처
- 원제: About Suspicious IP Throttling; How to Enable and Configure Suspicious IP Throttling - Auth0 Docs
- 저자·기관: Auth0(Okta)
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: https://auth0.com/docs/secure/attack-protection/suspicious-ip-throttling 본문, https://auth0.com/docs/secure/attack-protection/suspicious-ip-throttling/configure 전체(2026-12-29 읽음). 둘째 쪽은 첫째 쪽 안의 링크다.
- 종류: 공식 문서(제품 문서). 이 제품의 동작의 근거로만 쓴다. 더 좋은 자료: 제품 동작은 이 문서가 원자료다.

## 핵심
1. 의심 IP 제한은 로그인이나 가입을 빠르게 너무 많이 시도하는 IP 주소의 트래픽을 막아, 여러 계정을 노리는 빠른 공격을 막는다. 실패한 로그인이나 가입 시도가 많은 IP의 다음 시도에는 제한이 풀릴 때까지 HTTP 429 Too Many Requests로 답한다(About).
2. 로그인과 가입은 따로 센다. 로그인이 막힌 IP도 가입은 시도할 수 있고, 그 반대도 같다(How suspicious IP throttling works).
3. 로그인은 하루에 실패가 너무 많은 IP를 제한한다. 제한 비율은 24시간에 고르게 나눠 주는 시도 수로, 100이면 약 15분마다 새 시도 하나를 준다. 가입은 성공·실패와 관계없이 하루 총 시도 수로 센다(Login attempts, Signup attempts).
4. 형식이 잘못된 요청은 유효한 시도로 세지 않는다(Malformed requests and schema validation errors).
5. 테넌트를 만들 때 기본으로 켜져 있고, 끄지 말라고 강하게 권한다. 기본으로 IP가 의심스럽다고 표시되면 테넌트 관리자에게 메일을 보낸다. 프록시 뒤에 사용자가 많으면 제한에 걸리기 쉬워 IP AllowList(최대 100개 주소·CIDR)를 쓴다(configure 쪽).
6. 로그인 임계값은 한 IP가 하루에 할 수 있는 실패 횟수, 가입 임계값은 1분에 할 수 있는 시도 횟수로 사용자 지정한다. 두 쪽 모두 기본 임계값의 숫자는 적지 않는다(확인 필요)(Configure throttling limits and rates).

## 어디에 쓸까
- aind#78·aind#188: 접속 주소 시도 제한(IP 하나가 여러 계정을 노리는 것)을 계정 잠금과 따로 두는 한 제품의 사례. 「1시간에 100번」의 근거는 아니다.
- [[요청 제한]], [[무차별 대입 보호(Auth0)]]
