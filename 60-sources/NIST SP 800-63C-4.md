---
type: source
created: 2026-12-29
area: [security, design]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://doi.org/10.6028/NIST.SP.800-63c-4
creator: [David Temoshok, Justin Richer, Yee-Yin Choong, James Fenton, Naomi Lefkovitz, Andrew Regenscheid, Ryan Galluzzo]
claim: 신뢰 당사자(RP)는 한 RP 가입자 계정에 여러 연합 식별자를 연결할 수 있으나, 모든 연결 기능에 그 계정으로 인증된 세션을 요구해야 하며, 식별자를 더하거나 뺄 때 가입자에게 알려야 한다.
checked: 2026-12-29
---
# NIST SP 800-63C-4

> 한 줄 요약: 미국 정부 디지털 신원 지침의 연합(federation)·주장(assertion) 권이다. 소셜 로그인 같은 외부 IdP 로그인을 받는 서비스가 계정을 어떻게 만들고 잇고 지우는지 정한다.

## 출처
- 원제: Digital Identity Guidelines: Federation and Assertions(NIST SP 800-63C-4)
- 저자·기관: David Temoshok(NIST), Justin Richer(Bespoke Engineering), Yee-Yin Choong(NIST), James Fenton(Altmode Networks), Naomi Lefkovitz(NIST), Andrew Regenscheid(NIST), Ryan Galluzzo(NIST)
- 판/날짜: 최종판, 2025-07 발행(CSRC 「07/31/25: SP 800-63C-4 (Final)」). SP 800-63C(2020-03-02)를 대체한다.
- 읽은 곳: CSRC 소개 쪽 https://csrc.nist.gov/pubs/sp/800/63/c/4/final, 본문 https://pages.nist.gov/800-63-4/sp800-63c.html 의 3.8 RP Subscriber Accounts(3.8.1 Account Linking, 3.8.2 Account Resolution, 3.8.3 Alternative Authentication Processes)와 Glossary(2026-12-29 읽음). 다른 절은 읽지 않았다.
- 종류: 표준(NIST 특별 간행물). 더 좋은 자료: 원자료다. vault#242 댓글 3이 든 Auth0 문서보다 위의 자료라서 「연결 전에 인증」의 일반 근거로 이것을 쓴다.

## 핵심
1. 용어(Glossary): account linking은 여러 연합 식별자를 한 RP 가입자 계정에 연결하는 것, 또는 그 연결을 관리하는 것이다. account resolution은 연합 거래 전에 RP가 이미 가진 정보를 신뢰 협약 밖에서 RP 가입자 계정과 연결하는 것이다.
2. 용어(Glossary): 연합 식별자(federated identifier)는 주장 안의 주체 식별자와 그 주장을 낸 IdP의 식별자를 합친 것으로, 연합 거래 안에서 가입자를 유일하게 가리킨다. RP 가입자 계정은 IdP의 가입자 계정을 RP가 본 대로 RP가 만들고 관리하는 계정이며, 연합 식별자 하나 이상과 연결된다.
3. RP 가입자 계정은 그 바탕이 된 IdP·CSP의 가입자 계정과 따로 생애 주기를 가진다(3.8).
4. 한 RP 가입자 계정에 연합 식별자를 여럿 연결할 수 있다(MAY). 이를 허용하면 모든 연결 기능에 그 가입자 계정으로 인증된 세션을 요구해야 하고(SHALL), 새 연합 식별자를 잇기 전에 기존 연합 식별자 하나로 인증하게 해야 한다(SHOULD)(3.8.1).
5. 연합 식별자를 계정에서 떼면 그 식별자로는 계정에 들어오지 못하게 해야 한다(SHALL)(3.8.1).
6. 계정에 새 연합 식별자가 더해질 때, 그리고 계정은 남긴 채 연합 식별자를 뗄 때 가입자에게 알려야 한다(SHALL)(3.8).
7. account resolution을 하는 RP는 IdP에서 받는 속성이 가입자를 유일하게 가려낼 만큼인지 확인한 뒤에 연결하고, 가입자의 것이 아닌 연합 식별자에 계정 정보를 잇지 않게 설계해야 한다(SHALL)(3.8.2).
8. 연합 식별자도, 다른 인증 수단도, 복구 수단도 남지 않은 계정에 대한 방침을 문서로 두어야 하고(SHALL), 그런 계정은 비활성화하거나 종료하는 것이 좋다(SHOULD). 종료는 연합 식별자, 인증 수단, 속성, 신원 정보를 모두 지우는 것이다(3.8).
9. RP는 가입자가 RP 계정에 직접 인증 수단을 더하게 할 수 있고(MAY), 그때는 SP 800-63B를 따른다(SHALL)(3.8.3).

## 어디에 쓸까
- CleverAIFox/aind#188 회원 체계: 소셜 로그인 여러 개를 한 회원에 잇는 규칙, 로그인 식별자(연합 식별자)와 내부 계정(RP 가입자 계정)을 따로 두는 근거.
- [[계정 연결]] 정의의 근거.
- [[사전 탈취된 계정 실증 연구(Sudhodanan·Paverd)]]: 연결을 인증 없이 이메일 일치만으로 하면 생기는 공격.
