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
url: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
creator: [OWASP Cheat Sheet Series]
claim: 비밀번호 찾기는 계정이 있든 없든 같은 메시지와 같은 응답 시간으로 답하고, 재설정 토큰은 안전한 난수로 충분히 길게 만들어 안전하게 저장하며 한 번 쓰면 무효로 하고 알맞은 기간 뒤 만료해야 한다.
checked: 2026-12-30
---
# 비밀번호 찾기 치트 시트(OWASP)

> 한 줄 요약: 비밀번호를 잊은 사용자가 재설정을 요청하는 기능을 안전하게 만드는 OWASP의 요약 지침이다.

## 출처
- 원제: Forgot Password Cheat Sheet
- 저자·기관: OWASP Cheat Sheet Series(CC BY-SA 4.0)
- 판/날짜: 쪽에 판과 날짜가 없다(확인 필요).
- 읽은 곳: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html 전체(Introduction, Forgot Password Service, Account Recovery After Suspected Compromise, Methods, Account Lockout, References)(2026-12-29 읽음)
- 다시 읽음: 같은 쪽 전체(2026-12-30, vault#263). 핵심 2번(요청 단계)을 원문과 다시 맞춰 보았다.
- 종류: 공식 문서(보안 분야에서 널리 인용하는 OWASP 지침). 더 좋은 자료: 이 문서가 참고로 드는 [[NIST SP 800-63B-4]]의 Account Recovery와 [[OWASP ASVS]] V6.4는 이미 노트가 있다. 재설정 요청의 응답과 토큰 다루기는 이 문서가 더 구체적이라 쓴다.

## 핵심
1. 비밀번호 찾기 서비스는 사용자가 비밀번호 재설정을 요청하게 하는 기능이다. 간단해 보이지만 사용자 열거 공격(user enumeration attack) 같은 취약점이 흔히 생기는 곳이다(Introduction).
2. 요청 단계: 계정이 있든 없든 같은 메시지로 답한다. 응답 시간도 같게 해 어떤 계정이 있는지 알아내지 못하게 하며, 바로 끝내는(quick exit) 대신 같은 논리를 거치거나 비동기로 처리한다. 계정마다 요청 수를 제한하거나 CAPTCHA를 써서, 한 계정에 시간당 수천 번 요청해 메일함이나 SMS를 채우는 일을 막는다(Forgot Password Request). 몇 번까지 허용할지 같은 숫자는 적지 않는다. 「시간당 수천 번」은 막지 않을 때 생기는 공격의 예이고 한도가 아니다.
3. 재설정 방법은 부채널(메일, SMS)로 알리고, 가장 간단하고 빠른 것은 URL 토큰이다(Introduction, Methods).
4. 토큰과 코드는 암호학적으로 안전한 난수 생성기로 만들고, 무차별 대입을 막을 만큼 길고, 데이터베이스에서 한 사용자에 묶이며, 쓰면 무효가 되고, 안전하게 저장해야 한다. 한 번만 쓰고 알맞은 기간 뒤 만료한다(Introduction, General Security Practices).
5. URL 토큰: 재설정 URL을 Host 헤더로 만들지 않고 고정하거나 믿는 도메인 목록으로 검증하며, HTTPS를 쓰고, 재설정 쪽에 `Referrer-Policy: no-referrer`를 두고, URL의 토큰을 무차별 대입하지 못하게 요청 수를 제한한다(URL Tokens).
6. PIN은 SMS 같은 부채널로 보내는 6~12자리 숫자다. PIN으로는 비밀번호 재설정만 할 수 있는 제한된 세션을 만든다(PINs).
7. 새 비밀번호를 정할 때 두 번 입력하게 하고, 앱의 다른 곳과 같은 비밀번호 정책을 쓰며, 재설정했다는 메일을 보내되 비밀번호는 넣지 않는다. 재설정 뒤 자동으로 로그인시키지 않는다. 기존 세션을 모두 끊을지 묻거나 자동으로 끊는다(User Resets Password).
8. 유효한 토큰이 오기 전에는 계정을 바꾸지 않는다(예: 잠그지 않는다). 비밀번호 찾기 공격에 대응해 계정을 잠그면 사용자 이름을 아는 사람의 접근을 막는 데 쓰일 수 있다(Introduction, Account Lockout).
9. 보안 질문은 답을 추측하거나 얻기 쉬워 재설정의 유일한 수단으로 쓰지 않는다(Security Questions).
10. 탈취가 의심되는 계정을 복구할 때는 최근에 더하거나 바꾼 복구 정보에만 기대지 않고, 복구가 끝나면 기존 세션과 남은 재설정 링크·코드를 무효로 하며, 등록된 연락처로 알린다(Account Recovery After Suspected Compromise).

## 어디에 쓸까
- aind#191, aind#192(회원 체계의 메일 보내기 제한): 「지나친 자동 요청을 계정마다의 제한이나 CAPTCHA로 막는다」의 근거. 횟수는 이 문서에 없으므로 제품 문서([[인증 요청 한도(Supabase)]], [[요청 한도 설정(Auth0)]], [[인증 한도(Firebase)]])에서 가져오고 그 제품의 사실로만 쓴다.
- aind#188: 「비밀번호 찾기는 한 번만 쓰고 만료되는 메일 링크, 계정이 있든 없든 같은 답」의 근거. 비밀번호가 바뀌면 다른 세션을 끝내는 근거.
- [[비밀번호 재설정]], [[계정 열거]], [[계정 잠금]]
