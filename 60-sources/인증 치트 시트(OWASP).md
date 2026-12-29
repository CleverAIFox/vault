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
url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
creator: [OWASP Cheat Sheet Series]
claim: 로그인 실패 횟수는 출발 IP가 아니라 계정에 묶어 세고, 계정 잠금은 남의 계정을 잠그는 서비스 거부에 쓰이지 않게 설계하며, 인증 기능은 계정이 있든 없든 같은 오류 메시지와 같은 응답 시간으로 답해야 한다.
checked: 2026-12-29
---
# 인증 치트 시트(OWASP)

> 한 줄 요약: 로그인, 오류 메시지, 시도 제한, 계정 잠금, 계정 연결을 안전하게 만드는 OWASP의 요약 지침이다.

## 출처
- 원제: Authentication Cheat Sheet
- 저자·기관: OWASP Cheat Sheet Series(CC BY-SA 4.0)
- 판/날짜: 쪽에 판과 날짜가 없다(확인 필요).
- 읽은 곳: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html 「Implement Secure Password Recovery Mechanism」, 「Authentication and Error Messages」(Authentication Responses, Incorrect and correct response examples, Error Codes and URLs), 「Protect Against Automated Attacks」(Login Throttling, Account Lockout, CAPTCHA, Security Questions and Memorable Words), 「Secure Federated Account Linking」(2026-12-29 읽음)
- 종류: 공식 문서(보안 분야에서 널리 인용하는 OWASP 지침). 더 좋은 자료: 요구 사항 수준의 원자료는 [[OWASP ASVS]]와 [[NIST SP 800-63B-4]]이고, 이미 노트가 있다. 이 문서는 실패를 무엇에 묶어 세는지와 잠금의 서비스 거부 문제를 그 둘보다 구체적으로 적어서 쓴다.

## 핵심
1. 로그인, 비밀번호 재설정, 비밀번호 찾기는 사용자 ID나 비밀번호가 틀렸을 때, 계정이 없을 때, 계정이 잠기거나 꺼졌을 때 모두 같은 일반 오류 메시지로 답해야 한다. 가입 기능도 같은 방식을 쓸 수 있다. 공격자가 사용자 열거(user enumeration)를 하지 못하게 차이를 만들지 않으려는 것이다(Authentication Responses).
2. 처리 시간 차이도 차이가 된다. 사용자가 없을 때 바로 끝내는(quick exit) 구현은 응답 시간으로 틀린 사용자 이름과 틀린 비밀번호를 가르게 하므로, 어느 경우든 같은 과정을 거치게 한다(Authentication Responses).
3. 화면 문구가 같아도 HTTP 응답 코드가 다르면(예: 성공 200, 실패 403) 계정이 있는지 새어 나갈 수 있다(Error Codes and URLs).
4. 비밀번호 찾기의 옳은 답 예는 「그 메일 주소가 데이터베이스에 있으면 재설정 메일을 보낸다」이고, 가입의 옳은 답 예는 「입력한 주소로 계정 활성화 링크를 보냈다」이다(Incorrect and correct response examples).
5. 자동 공격을 셋으로 나눈다. 무차별 대입(한 계정에 여러 비밀번호), 크리덴셜 스터핑(다른 사이트에서 샌 쌍), 비밀번호 스프레이(약한 비밀번호 하나를 여러 계정에)다. 여러 방어를 겹쳐 쓰면 적당한 보호를 얻는다(Protect Against Automated Attacks).
6. 로그인 제한(Login Throttling)은 공격자가 보통의 대화식 수단으로 비밀번호를 너무 많이 추측하지 못하게 하는 보안 메커니즘이다(Login Throttling).
7. 계정 잠금은 정해진 횟수만큼 로그인에 실패하면 한동안 더 로그인 시도를 막는 것으로, 이런 공격에 대한 가장 흔한 보호다(Account Lockout).
8. 실패 횟수는 출발 IP 주소가 아니라 계정 자체에 묶어 세야 한다. 공격자가 많은 IP에서 시도하는 것을 막으려는 것이다(Account Lockout).
9. 잠금 정책에서 따질 것: 잠금 임계값(잠그기 전 실패 횟수), 관찰 기간(그 실패가 일어나야 하는 기간), 잠금 기간. 고정 기간(예: 10분) 대신 매우 짧게(예: 1초) 시작해 실패마다 두 배로 늘리는 지수적 잠금(exponential lockout)을 쓰는 곳도 있다(Account Lockout).
10. 계정 잠금은 남의 계정을 잠가 서비스 거부를 일으키는 데 쓰이지 않게 설계해야 한다. 한 방법은 계정이 잠겨도 비밀번호 찾기 기능으로 로그인하게 하는 것이다(Account Lockout).
11. 다중 인증이 비밀번호 관련 공격 대부분에 가장 좋은 방어다. CAPTCHA는 막는 장치가 아니라 공격을 더 오래, 더 비싸게 만드는 겹 방어로 보고, 몇 번 실패한 뒤에만 띄우는 편이 사용자에게 낫다(Multi-Factor Authentication, CAPTCHA).
12. 보안 질문은 인증이나 재인증에 쓰지 않는다. ASVS 6.4.2가 지식 기반 인증을 뺀다(Security Questions and Memorable Words).
13. 외부(OIDC) 신원을 기존 계정에 연결할 때는 `iss`와 `sub`의 조합으로 식별하고, 메일 주소 같은 속성이 같다는 것만으로 자동 연결하지 않으며, 기존 계정으로 인증된 세션을 요구하고, 연결·해제를 사용자에게 알린다(Secure Federated Account Linking).

## 어디에 쓸까
- aind#78·aind#188: 계정 단위로 실패를 세는 근거, 잠금의 서비스 거부 문제, 계정이 있든 없든 같은 답, 이메일이 같아도 자동으로 합치지 않음.
- [[계정 잠금]], [[계정 열거]], [[크리덴셜 스터핑]], [[다중 인증]], [[비밀번호 재설정]]
