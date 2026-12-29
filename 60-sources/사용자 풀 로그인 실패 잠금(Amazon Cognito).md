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
url: https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow-things-to-know.html
creator: [Amazon Web Services]
claim: Amazon Cognito 사용자 풀은 비밀번호 로그인 5번 실패에 1초 잠그고, 실패가 하나 늘 때마다 잠금 기간을 두 배로 늘려 최대 약 15분까지 잠근다.
checked: 2026-12-29
---
# 사용자 풀 로그인 실패 잠금(Amazon Cognito)

> 한 줄 요약: Amazon Cognito 사용자 풀이 비밀번호 로그인 실패에 잠금 기간을 두 배씩 늘리는 동작을 적은 공식 문서다.

## 출처
- 원제: Things to know about authentication with user pools - Amazon Cognito Developer Guide
- 저자·기관: Amazon Web Services
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow-things-to-know.html 「Lockout behavior for failed sign-in attempts」, 「Authentication session flow duration」(2026-12-29 읽음)
- 종류: 공식 문서(제품 문서). 이 제품의 동작의 근거로만 쓴다. 더 좋은 자료: 제품 동작은 이 문서가 원자료다. 지수적으로 늘리는 잠금의 일반 설명은 [[인증 치트 시트(OWASP)]]에 있다.

## 핵심
1. 사용자의 비밀번호로 5번 실패하면 1초 잠근다. 인증 없는 API와 IAM 인가 API 어느 쪽으로 요청했든 같다. 그 뒤 실패가 하나 늘 때마다 잠금 기간이 두 배가 되고, 최대 약 15분이다(Lockout behavior for failed sign-in attempts).
2. 누적 실패 횟수가 n이면 잠금 기간은 2^(n-5)초다. 잠금 중 시도는 Password attempts exceeded 예외가 나고, 다음 잠금 기간에 영향을 주지 않으며 n에도 들어가지 않는다(같은 절).
3. 잠금이 끝난 뒤 로그인에 성공하거나, 잠금 뒤 어느 때든 15분 동안 로그인 시도가 없으면 n=0으로 돌아간다(같은 절).
4. 이 동작은 바뀔 수 있다고 적는다. 비밀번호 인증을 하지 않는 사용자 지정 챌린지에는 적용되지 않는다(같은 절).
5. 인증 흐름의 각 챌린지는 기본 3분 안에 끝내야 세션 문자열이 만료되지 않는다(Authentication session flow duration).

## 어디에 쓸까
- aind#78·aind#188: 시도 제한 「실패마다 두 배, 최대 15분」을 정할 때 본 한 제품의 기본값. 다른 제품과 견줄 사례로만 쓴다.
- [[계정 잠금]]
