---
type: source
created: 2026-12-25
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html
creator: [OWASP]
claim: 크리덴셜 스터핑은 다른 곳에서 유출된 아이디·비밀번호 쌍을 대입하는 공격이고, 가장 좋은 방어는 다중 인증이며 나머지 방어는 여러 겹으로 쌓는다.
checked: 2026-12-25
---
# 크리덴셜 스터핑 방어 치트 시트(OWASP)

> 한 줄 요약: 남의 사이트에서 샌 비밀번호로 로그인을 노리는 공격을 막는 방법 모음이다. 다중 인증이 첫째다.

## 출처
- 원제: Credential Stuffing Prevention Cheat Sheet
- 저자·기관: OWASP Cheat Sheet Series
- 판: 페이지에 판과 날짜가 없다. 2026-12-25에 읽었다.

## 핵심
1. 세 공격을 나눈다. 무차별 대입, 크리덴셜 스터핑, 비밀번호 스프레이다.
2. 다중 인증이 이 공격들을 막는 가장 좋은 방어라고 본다.
3. 다중 인증을 못 쓰면 여러 방어를 겹쳐 쌓고, 하나는 뚫린다고 가정한다.

## 세 공격의 차이
- 무차별 대입: 한 계정에 여러 비밀번호를 넣어 본다.
- 크리덴셜 스터핑: 다른 사이트에서 유출된 아이디·비밀번호 쌍을 넣어 본다.
- 비밀번호 스프레이: 약한 비밀번호 하나를 여러 계정에 넣어 본다.

## 그 밖의 방어
- 수상한 로그인에만 CAPTCHA를 띄운다. CAPTCHA도 뚫릴 수 있다.
- IP 차단만으로 막지 않는다. 단계적으로, 잠시만 막는다.
- 기기 지문과 연결 지문(JA3, HTTP/2 지문)을 본다.
- 유출된 비밀번호인지 확인한다. Pwned Passwords를 예로 든다.
- 보안 질문은 추가 확인 수단으로 쓰지 않는다.
- 이상한 로그인이 있으면 사용자에게 알린다.
- 미끼 계정이나 허니토큰은 이 문서에 나오지 않는다.

## 어디에 쓸까
- [[크리덴셜 스터핑]]
