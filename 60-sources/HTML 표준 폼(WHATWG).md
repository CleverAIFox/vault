---
type: source
created: 2026-12-26
area: [design, security]
subject: [ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://html.spec.whatwg.org/multipage/forms.html
creator: ["WHATWG"]
claim: placeholder 속성은 라벨 대신 쓰지 않으며, 로그인과 가입 칸에는 current-password·new-password·username 자동 완성 값을 쓰고, 서버는 클라이언트 검증에 기대지 않는다.
checked: 2026-12-26
---
# HTML 표준 폼(WHATWG)

> 한 줄 요약: 웹 폼의 라벨, 자동 완성 값, 검증을 정한 HTML 표준(Living Standard)의 폼 절이다.

## 출처
- 저자·기관: WHATWG, HTML Living Standard 4.10절 Forms(2026-12-21 갱신판)
- 읽은 곳: html.spec.whatwg.org의 여러 쪽 판(2026-12-26). 4.10.5.3.10, 4.10.19.7, 4.10.21.4절을 읽었다.

## 핵심
1. 4.10.5.3.10 placeholder 속성: "The placeholder attribute should not be used as an alternative to a label." 라벨이 주는 힌트는 늘 보이고, placeholder의 짧은 힌트는 사용자가 값을 넣기 전에만 보인다.
2. 4.10.19.7 자동 완성: `username`은 사용자 이름, `new-password`는 계정을 만들거나 비밀번호를 바꿀 때의 새 비밀번호, `current-password`는 로그인할 때의 현재 비밀번호다.
3. 4.10.21.4 보안: "Servers should not rely on client-side validation." 악의적 사용자는 일부러, 오래된 브라우저나 자동 도구 사용자는 모르고 클라이언트 검증을 건너뛸 수 있다. 제약 검증 기능은 사용자 경험을 위한 것이지 보안 장치가 아니다.
4. 4.10.1 Introduction(https://html.spec.whatwg.org/multipage/forms.html#introduction-4): 텍스트, 버튼, 체크박스, 범위, 색 고르기 컨트롤 같은 폼 컨트롤을 가진 웹 페이지의 구성 요소다.

## 어디에 쓸까
- [[플레이스홀더]]
- [[인라인 검증]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[폼(HTML)]]
