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
url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
creator: [OWASP Cheat Sheet Series]
claim: 옛 비밀번호 해시는 사용자가 다음에 비밀번호를 입력할 때 새 알고리즘이나 새 작업 인자로 다시 해시해 올리고, 그동안 옛 방식과 새 방식이 섞여 있으므로 알고리즘과 작업 인자를 해시와 함께 표준 형식으로 저장하라고 권한다.
checked: 2026-12-29
---
# 비밀번호 저장 치트 시트(OWASP)

> 한 줄 요약: 비밀번호를 느린 해시로 저장하는 법과, 옛 해시를 로그인 때 새 방식으로 올리는 법을 적은 OWASP 치트 시트다.

## 출처
- 저자·기관: OWASP Cheat Sheet Series
- 판/날짜: 쪽에 날짜가 없다(확인 필요).
- 읽은 곳: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html 의 Introduction, Using Work Factors(Upgrading the Work Factor 포함), Upgrading Legacy Hashes(2026-12-29 읽음)
- 종류: 공식 문서(OWASP 지침). 더 좋은 자료: vault#242 댓글 2가 든 [[Spring Security 참조 문서(Spring)]]는 제품 동작만 말하고 로그인 때 다시 해시하는 일반 절차를 적지 않아, 일반 절차의 근거로는 이 문서를 쓴다. [[NIST SP 800-63B-4]] 3.1.1.2는 해시 방식은 정하나 옛 해시 올리기 절차는 이번에 찾지 못했다.

## 핵심
1. 비밀번호는 평문으로 저장하지 않고 Argon2id, bcrypt, PBKDF2 같은 강하고 느린 해시로 지킨다. 비밀번호마다 고유한 솔트를 더한다. SHA-256 같은 빠른 해시는 맞지 않는다(Introduction).
2. 권장 최소 설정: Argon2id는 메모리 19 MiB, 반복 2, 병렬 1. 쓸 수 없으면 scrypt(CPU/메모리 비용 2^17, 블록 크기 8, 병렬 1). 레거시 bcrypt는 작업 인자 10 이상, 비밀번호 72바이트 한도. FIPS-140이 필요하면 PBKDF2 작업 인자 600,000 이상, HMAC-SHA-256(Introduction).
3. 작업 인자는 해시 알고리즘의 반복 횟수이고 보통 해시 출력에 함께 저장된다. 해시 계산은 대체로 1초보다 짧아야 한다(Using Work Factors).
4. 작업 인자를 올리는 가장 흔한 방법은 사용자가 다음에 인증할 때까지 기다렸다가 새 작업 인자로 비밀번호를 다시 해시하는 것이다. 다시 로그인하지 않는 사용자의 해시는 끝내 올라가지 않을 수 있다(Upgrading the Work Factor).
5. MD5, SHA-1 같은 덜 안전한 해시를 쓰던 앱은 사용자가 비밀번호를 입력할 때(보통 인증할 때) 그 입력을 새 알고리즘으로 다시 해시한다(Upgrading Legacy Hashes).
6. 로그인하지 않는 사용자의 옛 해시가 남는 문제의 두 방법: 오래 쓰지 않은 사용자의 해시를 만료·삭제하고 재설정을 요구하거나, 옛 해시를 새 알고리즘의 입력으로 감싼 뒤(예: bcrypt(md5($password))) 다음 로그인 때 비밀번호를 바로 해시한 값으로 바꾼다. 감싼 해시는 더 쉽게 깨질 수 있다(Upgrading Legacy Hashes).
7. 해시 방식은 언젠가 다시 올려야 하므로 올리기 쉽게 만든다. 전환 기간에는 옛 방식과 새 방식이 섞이는 것을 허용한다. 알고리즘과 작업 인자를 PHC 문자열 형식 같은 표준 형식으로 비밀번호와 함께 저장하면 섞어 쓰기 쉽다(Upgrading Legacy Hashes).

## 어디에 쓸까
- CleverAIFox/aind#188 회원 체계: 옛 가입 세대의 비밀번호 해시를 로그인 때 새 방식으로 올리는 근거.
- [[비밀번호 해시 갱신]] 정의의 근거. 제품에서 어떻게 하는지는 [[Spring Security 참조 문서(Spring)]]의 Password Storage 절을 본다.
