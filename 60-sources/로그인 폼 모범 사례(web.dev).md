---
type: source
created: 2026-12-25
area: [design, security]
subject: [ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
url: https://web.dev/articles/sign-in-form-best-practices
creator: [Sam Dutton]
claim: 로그인 폼은 플레이스홀더 대신 진짜 라벨을 쓰고, 알맞은 autocomplete 값과 비밀번호 보기 버튼을 두며, 클라이언트 검증은 서버 검증을 대신하지 못한다.
checked: 2026-12-25
---
# 로그인 폼 모범 사례(web.dev)

> 한 줄 요약: 로그인 폼을 HTML 기본기로 다듬는 안내다. 라벨, 입력 종류, 자동 완성 값을 바르게 쓰라고 한다.

## 출처
- 원제: Sign-in form best practices
- 저자·기관: Sam Dutton, web.dev
- 판: 읽은 글에서 날짜를 찾지 못했다. 2026-12-25에 읽었다.

## 핵심
1. 플레이스홀더를 라벨로 쓰지 말고 `<label>`을 입력칸 위에 둔다.
2. 로그인 칸은 `current-password`, 가입 칸은 `new-password`로 autocomplete를 단다.
3. 브라우저 검증과 자바스크립트 검증을 쓰되, 서버 검증을 빼지 않는다.

## 세부
- 이메일 칸은 `type="email"`과 `autocomplete="username"`을 함께 쓴다.
- PIN은 `inputmode="numeric"`을 쓰고, ID에 `type="number"`를 쓰지 않는다.
- 비밀번호 보기 버튼은 자바스크립트로 만든다. 브라우저에 기본으로 없다.
- 모바일 키보드가 칸을 가리면 이메일과 비밀번호를 두 단계로 나눠 받는다.
- 패스키와 WebAuthn은 이 글에 나오지 않는다.

## 어디에 쓸까
- [[플레이스홀더]]
- [[인라인 검증]]
