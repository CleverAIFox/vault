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
url: https://developers.kakao.com/docs/latest/ko/kakaologin/faq
creator: [카카오]
claim: 카카오 로그인의 리다이렉트 URI는 로그인과 동의를 마친 사용자가 인가 코드와 함께 이동하는 주소로 미리 등록해야 하며, 공식 FAQ는 http://localhost:4000/redirect를 예로 든다.
checked: 2026-12-29
---
# 카카오 로그인 FAQ(카카오)

> 한 줄 요약: 카카오 로그인의 리다이렉트 URI, 인가 코드, 자주 나는 오류를 묻고 답하는 공식 문서다.

## 출처
- 원제: 카카오 로그인 > FAQ - 카카오디벨로퍼스 문서
- 저자·기관: 카카오
- 판/날짜: 쪽에 날짜가 없다(확인 필요). 주소 https://developers.kakao.com/docs/latest/ko/kakaologin/faq 는 https://developers.kakao.com/docs/ko/kakaologin/faq 로 넘어간다.
- 읽은 곳: 「개념 이해」의 Q. 리다이렉트 URI는 무엇인가요?, Q. 인가 코드와 액세스 토큰이 무엇인가요?, Q. 전화번호는 수집 후 제공 옵션을 사용할 수 없나요?; 「문제 해결」의 Q. KOE006 에러가 발생해요.(2026-12-29 읽음)
- 종류: 공식 문서(제품 문서). 카카오 로그인의 동작 근거로만 쓴다. 더 좋은 자료: 원자료다.

## 핵심
1. 리다이렉트 URI는 사용자가 카카오계정으로 로그인하고 동의를 마친 뒤 이동하는 주소다. 이 주소로 인가 코드가 함께 전달되므로 카카오디벨로퍼스에 미리 등록해야 한다(Q. 리다이렉트 URI는 무엇인가요?).
2. 예로 `http://localhost:4000/redirect?code=abc123xyz`를 들고, `http://localhost:4000/redirect`가 등록한 리다이렉트 URI, `code` 값이 인가 코드라고 설명한다(같은 답).
3. 인가 코드는 로그인에 성공했다는 증거이고, 서버는 이 코드로 카카오에서 액세스 토큰을 받는다(같은 답, Q. 인가 코드와 액세스 토큰이 무엇인가요?).
4. KOE006은 등록하지 않은 리다이렉트 URI로 인가 코드를 요청할 때 난다. [앱] > [플랫폼 키] > [REST API 키] 또는 [JavaScript 키]에서 리다이렉트 URI를 등록하거나, 등록된 URI를 `redirect_uri` 값으로 쓴다(Q. KOE006 에러가 발생해요.).
5. 카카오계정(전화번호) 동의항목은 수집 후 제공 설정을 쓸 수 없다. 카카오톡을 쓰지 않는 카카오계정은 전화번호를 줄 수 없으므로, 필수 동의로 두어도 값이 빈 사용자가 있고, 그때는 서비스가 직접 받아야 한다(Q. 전화번호는 수집 후 제공 옵션을 사용할 수 없나요?).

## 어디에 쓸까
- aind#78: localhost 리디렉션 주소. aind#188: 카카오가 전화번호를 주지 못하는 회원이 있다는 점(가입 정보를 우리 화면에서 더 받는 근거).
- [[카카오 앱 설정(카카오)]], [[카카오 로그인 예제 코드 시험(카카오)]]
