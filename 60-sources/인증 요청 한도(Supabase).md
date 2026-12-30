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
url: https://supabase.com/docs/guides/auth/rate-limits
creator: [Supabase]
claim: Supabase Auth는 인증 메일을 같은 사용자에게 60초에 한 통, 메일을 보내는 엔드포인트마다 접속 주소당 기본 5분에 30번, 기본 메일 제공자로는 프로젝트 전체에 1시간 2통까지 보내며, 한도를 넘으면 429로 답한다.
checked: 2026-12-30
---
# 인증 요청 한도(Supabase)

> 한 줄 요약: Supabase Auth가 엔드포인트마다 무엇을 기준으로(프로젝트 전체, 접속 주소, 사용자) 몇 번까지 받는지와 그 한도를 바꿀 수 있는지를 적은 공식 문서다.

## 출처
- 원제: Auth rate limits - Supabase Docs
- 저자·기관: Supabase
- 판/날짜: 쪽에 「Updated Dec 22, 2026」이 있다.
- 읽은 곳: https://supabase.com/docs/guides/auth/rate-limits 전체(Limits by endpoint, Project-wide limits, Per IP address, Per user, How rate limits combine in a single flow, Rate limit behavior, IP address forwarding)(2026-12-30 읽음)
- 종류: 공식 문서(제품 문서). 이 제품의 한도와 동작의 근거로만 쓴다. 더 좋은 자료: 제품 한도는 이 문서가 원자료다. 메일 발송 횟수를 정한 표준은 [[비밀번호 찾기 치트 시트(OWASP)]]에도 없다.

## 핵심
1. 한도를 넘으면 HTTP 429 Too Many Requests와 `over_request_rate_limit`, `over_email_send_rate_limit`, `over_sms_send_rate_limit` 같은 오류 코드로 답한다(머리말).
2. 프로젝트 전체 한도: Supabase Auth가 보내는 메일은 기본 메일 제공자를 쓰면 모든 요금제에서 1시간 2통이다. 사용자 SMTP나 Send Email 훅을 쓰면 바꿀 수 있다(`rate_limit_email_sent`). SMS는 기본 1시간 30통이다(Project-wide limits).
3. 접속 주소마다의 한도: 가입(이메일·전화), OTP·매직 링크 로그인, 비밀번호 재설정(`/auth/v1/recover`), 다시 보내기, 사용자 수정은 기본 5분에 30번, 순간 30번까지다. 엔드포인트마다 따로 세고, 나중에 검증에 실패한 요청도 센다. 익명 가입과 비밀번호 로그인은 이 한도에서 빠진다(`rate_limit_otp`, Per IP address).
4. 같은 표의 다른 한도: 비밀번호·갱신 토큰 로그인은 기본 5분 150번, 토큰 검증은 5분 30번, 익명 가입은 1시간 30번, MFA 확인은 1분 15번이며 MFA 한도는 바꿀 수 없다(Per IP address).
5. 사용자마다의 한도: 가입 확인 메일, 이메일 OTP·매직 링크, 비밀번호 재설정 메일은 같은 사용자에게 60초에 한 통이다. 셋은 설정 하나(`smtp_max_frequency`, 대시보드의 Minimum interval per user)를 함께 쓰고, 사용자 SMTP를 쓸 때만 바꿀 수 있다(Per user).
6. 사용자마다의 타이머를 함께 쓰는 범위는 다르다. 가입 확인은 미확인 사용자의 OTP·매직 링크와 타이머를 함께 쓰고 비밀번호 재설정과는 따로다. 비밀번호 재설정은 확인된 사용자의 매직 링크와 함께 쓰고 가입 확인이나 이메일 변경과는 따로다(Per user).
7. 한 흐름이 여러 한도를 지난다. 매직 링크 로그인은 요청할 때 가입·OTP 한도, 보낼 때 메일 한도, 링크를 누를 때 토큰 검증 한도를 지난다(How rate limits combine in a single flow).
8. 접속 주소마다의 한도는 토큰 버킷으로 센다. 대부분의 버킷은 30개를 담아, 쉬던 클라이언트가 한꺼번에 30번까지 보낼 수 있다(Rate limit behavior).
9. 기본으로는 Supabase Auth를 부른 클라이언트의 접속 주소로 센다. 서버나 프록시가 사용자 대신 부르면, 비밀 API 키를 쓰고 기능을 켠 경우에만(새 프로젝트는 직접 켜야 한다) `Sb-Forwarded-For` 헤더의 최종 사용자 주소로 센다(IP address forwarding).

## 내 생각
- 이 문서에서 한도의 기준은 프로젝트 전체, 접속 주소, 사용자 세 가지다. [[요청 한도 설정(Auth0)]], [[인증 한도(Firebase)]]와 견줄 때 이 셋으로 나누어 본다.

## 어디에 쓸까
- aind#191, aind#192(회원 체계의 메일 보내기 제한): 「Supabase는 같은 사용자에게 60초에 한 통, 접속 주소마다 5분 30번, 기본 메일 제공자 1시간 2통」의 근거. 이 제품의 사실로만 쓴다.
