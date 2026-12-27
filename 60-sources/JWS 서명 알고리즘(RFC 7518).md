---
type: source
created: 2026-12-26
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc7518#section-3.1
creator: [Michael B. Jones]
claim: JWS의 alg 값 가운데 HS256은 구현 필수, RS256은 권장, ES256(P-256과 SHA-256의 ECDSA)은 앞으로 요구가 강해질 권장(Recommended+)이며, ES256 서명은 R과 S를 32옥텟씩 이은 64옥텟이어야 한다.
checked: 2026-12-26
---
# JWS 서명 알고리즘(RFC 7518)

> 한 줄 요약: JSON Web Algorithms 표준의 JWS 서명 알고리즘 표(3.1절)와 ECDSA 서명 규칙(3.4절)이다.

## 출처
- 원제: JSON Web Algorithms (JWA), RFC 7518
- 저자·기관: M. Jones(Microsoft), IETF JOSE 작업반
- 연도·실린 곳: 2015-05, IETF Standards Track(Proposed Standard). DOI 10.17487/RFC7518
- 갱신: RFC Editor 메타데이터에 RFC 9864(2025-10)가 "updated by"로 있다. RFC 9864는 JOSE의 ES256을 "fully specified" 알고리즘의 예로 들고, 다형(polymorphic) 알고리즘만 폐기한다(RFC 9864 초록과 1절, 2.1절). ES256의 뜻은 바뀌지 않는다.
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc7518.txt 의 3.1–3.4절, 3.6절(2026-12-26). RFC 9864는 초록, 1절, 2.1절만 읽었다.

## 핵심
1. 3.1절 표의 구현 요구: HS256 Required, RS256 Recommended, ES256 Recommended+, 나머지(HS384, HS512, RS384, RS512, ES384, ES512, PS256–PS512, none) Optional. "+"는 다음 판에서 요구가 강해질 가능성이 높다는 뜻이다.
2. ES256은 "ECDSA using P-256 and SHA-256"이다. 서명값은 R과 S를 각각 32옥텟 big-endian으로 바꿔 R, S 순으로 이은 64옥텟이고, 앞자리 0 옥텟을 줄이면 안 된다(MUST NOT). 검증 때 64옥텟이 아니면 실패다(3.4절).
3. `none`(서명 없는 JWS)은 기본으로 받아들이면 안 되고(MUST NOT), 다운그레이드 공격을 막으려고 전역으로 허용 신호를 보내면 안 된다(3.6절).

## 세부
- 3.4절: ECDSA는 RSA와 같은 보안을 더 짧은 키로 내고 많은 연산이 빠르다. 그래서 같은 강도의 RSA 서명보다 서명이 훨씬 짧다.
- 3.2절: HMAC 키는 해시 출력 크기 이상이어야 하고(HS256은 256비트), 비교는 상수 시간으로 한다.
- 3.3절: RSASSA-PKCS1-v1_5는 2048비트 이상 키를 쓴다.
- ES384는 96옥텟, ES512는 132옥텟 서명이다(P-521의 521비트 정수는 66옥텟으로 표현).

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0012(인증 스타터), maat ADR-0014(로그인)의 ES256. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다, maat 쪽은 CleverAIFox/maat#82(2026-12-27 조사).
