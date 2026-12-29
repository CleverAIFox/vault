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
url: https://developers.kakao.com/docs/ko/kakaologin/rest-api#unlink
creator: [카카오]
claim: 카카오 로그인의 연결 해제 API(POST https://kapi.kakao.com/v1/user/unlink)는 사용자의 동의를 철회하고 발급한 액세스 토큰과 리프레시 토큰을 폐기하며, 액세스 토큰이나 서비스 앱 어드민 키로 호출하고 성공하면 해제된 사용자의 회원번호를 돌려준다.
checked: 2026-12-29
---
# 카카오 로그인 REST API(카카오)

> 한 줄 요약: 카카오 로그인의 REST API 참조 문서다. 이 노트는 「연결 해제」 절(탈퇴 때 부르는 API)과, 그와 다른 「로그아웃」 절을 정리한다.

## 출처
- 저자·기관: 카카오(Kakao Developers)
- 판/날짜: 쪽에 마지막 갱신일이 보이지 않는다(「확인 필요」)
- 읽은 곳: https://developers.kakao.com/docs/ko/kakaologin/rest-api 의 「연결 해제」 절(#unlink)과 「로그아웃」 절(2026-12-29 읽음). 다른 절은 목차만 보았다
- 종류: 공식 문서. 더 좋은 자료: 카카오 API의 동작은 이 문서가 원자료다. 토큰 폐기의 표준은 [[OAuth 2.0 토큰 폐기(RFC 7009)]]다
- 이름: 과제는 「연결 끊기」라고 적었으나 문서의 절 이름은 「연결 해제」다

## 핵심
1. 연결 해제는 사용자의 동의를 철회하고, 발급한 액세스 토큰과 리프레시 토큰을 폐기(Token revocation)한다(연결 해제, 기본 정보).
2. 요청은 `POST https://kapi.kakao.com/v1/user/unlink`다. 인증 방식은 액세스 토큰(`Authorization: Bearer ${ACCESS_TOKEN}`)과 서비스 앱 어드민 키(`Authorization: KakaoAK ${SERVICE_APP_ADMIN_KEY}`) 두 가지다(연결 해제, 기본 정보·요청).
3. 어드민 키 방식은 본문에 `target_id_type`(user_id로 고정)과 `target_id`(연결을 끊을 사용자의 회원번호, Long)를 필수로 보낸다. Content-Type은 `application/x-www-form-urlencoded;charset=utf-8`이다(요청: 서비스 앱 어드민 키 방식).
4. 응답 본문의 `id`는 연결 해제에 성공한 사용자의 회원번호다(응답).
5. 요구 사항은 카카오 로그인 사용 설정과 리다이렉트 URI 등록이다(기본 정보).
6. 연결 해제의 발생 상황, 필요한 조치, 로그아웃과의 차이는 「이해하기」 문서의 연결 해제 절(../kakaologin/common#unlink)을 보라고 적는다(연결 해제).
7. 로그아웃(`POST https://kapi.kakao.com/v1/user/logout`)은 서비스에 발급한 사용자의 토큰을 폐기해 카카오 로그인 세션을 끝낸다. 웹 브라우저의 카카오계정 로그인 상태까지 끝내려면 「카카오계정과 함께 로그아웃」 API를 따로 쓴다(로그아웃).

## 주의
- 동의 철회와 토큰 폐기는 문서의 문장이다. 연결 해제 뒤 카카오가 이 앱에 대해 무엇을 지우는지는 이 절에 없다(「확인 필요」).
- 탈퇴 절차에 연결 해제를 넣어야 한다는 것과 연결 해제 웹훅은 기존 노트 [[카카오 로그인 이해하기와 디자인 가이드(카카오)]]가 적는다.

## 어디에 쓸까
- aind#188 회원 체계 초안(ADR-0024 제안)의 근거로, 탈퇴 때 카카오 연결 해제 API를 부르는 절차에 쓴다. 노트를 쓰게 한 이슈는 vault#251이다.
