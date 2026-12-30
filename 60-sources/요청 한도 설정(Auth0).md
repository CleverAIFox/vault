---
type: source
created: 2026-12-30
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://auth0.com/docs/troubleshoot/customer-support/operational-policies/rate-limit-policy/rate-limit-configurations
creator: [Auth0(Okta)]
claim: Auth0의 Free와 Essentials·Professional 요금제에서 비밀번호 변경(재설정) 요청은 한 접속 주소에서 한 이메일 주소로 1분에 1번(순간 10번)까지, 패스워드리스 코드·링크 요청은 한 접속 주소에서 1시간에 50번(순간 50번)까지 받는다.
checked: 2026-12-30
---
# 요청 한도 설정(Auth0)

> 한 줄 요약: Auth0가 요금제마다 인증 API의 엔드포인트별 요청 한도(순간 한도, 지속 한도, 무엇을 기준으로 세는지)를 표로 적은 공식 문서다.

## 출처
- 원제: Rate Limit Configurations; Free; Essentials and Professional - Auth0 Docs
- 저자·기관: Auth0(Okta)
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: 목록 쪽 https://auth0.com/docs/troubleshoot/customer-support/operational-policies/rate-limit-policy/rate-limit-configurations 와, 거기서 링크한 Free 쪽(`.../rate-limit-configurations/free-public`)과 Essentials and Professional 쪽(`.../rate-limit-configurations/essentials-professional-b2b`)의 Authentication API 표(2026-12-30 읽음). Enterprise와 Private Cloud 쪽은 읽지 않았다.
- 종류: 공식 문서(제품 문서). 이 제품의 한도의 근거로만 쓴다. 더 좋은 자료: 제품 한도는 이 문서가 원자료다.

## 핵심
1. 목록 쪽은 한도가 구독 종류마다 다르다고 하고, Free, Essentials and Professional(목록 설명에는 B2B Essentials 포함), Enterprise, Private Cloud 여러 등급의 쪽으로 나눈다(Rate Limit Configurations).
2. 표마다 엔드포인트, 메서드, 순간 한도(Burst Request Limit), 지속 한도(Sustained Request Limit), 세는 기준(Limit Type)을 적는다(Free, Essentials and Professional).
3. Free: Authentication API 전체는 순간 300, 1분 300번이다. 비밀번호 변경(`/dbconnections/change_password`와 `u/reset-password/request/:connection`)은 순간 10, 1분 1번이고 「한 접속 주소에서 한 이메일 주소로」 센다. 패스워드리스 코드·링크 받기(`/passwordless/start`)는 순간 50, 1시간 50번이고 접속 주소마다 센다(Free).
4. Essentials and Professional: Authentication API 전체는 순간 25, 1초 25번이다. 비밀번호 변경(Universal Login의 비밀번호 재설정 포함)은 순간 10, 1분 1번, 패스워드리스 코드·링크 받기는 순간 50, 1시간 50번이며, 세는 기준은 Free와 같다(Essentials and Professional).
5. Essentials and Professional 쪽의 「모든 구독 유형」 표에는 Universal Login의 패스워드리스 이메일·SMS 확인 화면이 각각 순간 5, 1분 5번, 접속 주소마다로 따로 있다(Essentials and Professional 쪽의 Universal Login Flow Endpoints. Free 쪽에는 이 표가 없다).

## 내 생각
- 비밀번호 재설정 메일은 「접속 주소와 이메일의 짝」으로, 패스워드리스는 「접속 주소」로 센다. 같은 회사 안에서도 메일 종류마다 세는 기준이 다르다.

## 어디에 쓸까
- aind#191, aind#192(회원 체계의 메일 보내기 제한): 「Auth0는 재설정 요청을 한 접속 주소에서 한 이메일로 1분 1번(순간 10번), 패스워드리스를 접속 주소마다 1시간 50번 받는다」의 근거. 이 제품의 사실로만 쓴다.
- [[무차별 대입 보호(Auth0)]], [[의심 IP 제한(Auth0)]]: 같은 회사의 로그인 실패 대응
