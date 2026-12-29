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
url: https://learn.microsoft.com/en-us/entra/identity/authentication/howto-password-smart-lockout
creator: [Microsoft]
claim: Microsoft Entra 스마트 잠금은 기본으로 10번 실패(Azure Public)에 계정을 1분 잠그고, 잠금이 되풀이되면 더 길게 잠그며, 익숙한 곳과 낯선 곳의 실패를 따로 센다.
checked: 2026-12-29
---
# 스마트 잠금(Microsoft Entra)

> 한 줄 요약: Microsoft Entra ID가 비밀번호 추측을 막으려고 계정을 잠그는 기본 동작과 설정값을 설명하는 공식 문서다.

## 출처
- 원제: Protect user accounts from attacks with Microsoft Entra smart lockout
- 저자·기관: Microsoft Learn
- 판/날짜: Last updated on 2026-06-05(쪽에 적힌 날짜)
- 읽은 곳: https://learn.microsoft.com/en-us/entra/identity/authentication/howto-password-smart-lockout 머리말, 「How smart lockout works」, 「Manage Microsoft Entra smart lockout values」, 「Testing Smart lockout」, 「Default protections」(2026-12-29 읽음)
- 종류: 공식 문서(제품 문서). 이 제품의 기본값과 동작의 근거로만 쓴다. 계정 잠금 개념의 정의나 효과의 근거로 쓰지 않는다. 더 좋은 자료: 제품 기본값은 이 문서가 원자료다. 일반 지침은 [[인증 치트 시트(OWASP)]]와 [[NIST SP 800-63B-4]]를 본다.

## 핵심
1. 기본으로 Azure Public과 21Vianet 테넌트는 10번, Azure US Government 테넌트는 3번 실패하면 로그인을 잠근다(How smart lockout works).
2. 잠금 뒤 실패할 때마다 다시 잠근다. 잠금 기간은 처음 1분이고 뒤로 갈수록 길어진다. 얼마씩 늘어나는지는 공격자가 우회하지 못하게 공개하지 않는다(How smart lockout works).
3. 설정에서 잠금 임계값 기본은 10(Azure US Government는 3), 잠금 기간 기본은 60초다. 잠금 기간이 끝난 뒤 첫 로그인도 실패하면 다시 잠기고, 되풀이되면 기간이 늘어난다(Manage Microsoft Entra smart lockout values).
4. 최근 틀린 비밀번호 해시 셋을 기억해, 같은 틀린 비밀번호를 여러 번 넣어도 잠금 횟수를 올리지 않는다(How smart lockout works).
5. 익숙한 곳과 낯선 곳을 나눠 각각 따로 잠금 횟수를 센다. 진짜 사용자가 잠기지 않는다는 보장은 없다(How smart lockout works).
6. 잠긴 사용자는 셀프 서비스 비밀번호 재설정(SSPR)으로 다시 들어올 수 있다. 「I forgot my password」를 고르면 잠금 기간이 0초로 돌아가고, 「I know my password」를 고르면 잠금 타이머가 계속된다. 관리자는 기간을 기다리지 않고 풀 수 있다(How smart lockout works).
7. 스마트 잠금은 모든 고객에게 늘 켜져 있다. 값을 바꾸려면 Microsoft Entra ID P1 이상 라이선스가 필요하다(How smart lockout works, Manage Microsoft Entra smart lockout values).
8. 스마트 잠금과 별도로 IP 트래픽 같은 신호를 분석해 이상한 로그인을 비밀번호가 맞든 틀리든 막고 AADSTS50053을 돌려준다(Default protections).

## 어디에 쓸까
- aind#78·aind#188: 시도 제한 「10번 실패하면 1분, 그 뒤 더 길게」를 정할 때 본 한 제품의 기본값. 다른 제품과 견줄 사례로만 쓴다.
- [[계정 잠금]]
