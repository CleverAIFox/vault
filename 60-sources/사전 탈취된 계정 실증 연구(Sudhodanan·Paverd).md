---
type: source
created: 2026-12-29
area: [security, design]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://www.usenix.org/system/files/sec22-sudhodanan.pdf
creator: [Avinash Sudhodanan, Andrew Paverd]
claim: 공격자가 피해자보다 먼저 피해자의 이메일로 계정을 만들어 두는 계정 사전 탈취 공격이 다섯 가지 있고, 인기 서비스 75개 가운데 적어도 35개가 하나 이상에 취약했으며, 근본 원인은 계정을 쓰게 하기 전에 식별자의 소유를 확인하지 않은 것이다.
checked: 2026-12-29
---
# 사전 탈취된 계정 실증 연구(Sudhodanan·Paverd)

> 한 줄 요약: 일반 가입(비밀번호)과 연합 가입(SSO)이 함께 있는 서비스에서, 피해자가 가입하기 전에 계정을 미리 뺏어 두는 공격을 정리하고 실제 서비스를 시험한 논문이다.

## 출처
- 원제: Pre-hijacked accounts: An Empirical Study of Security Failures in User Account Creation on the Web
- 저자·기관: Avinash Sudhodanan(독립 연구자), Andrew Paverd(Microsoft Security Response Center)
- 판/날짜: 31st USENIX Security Symposium 논문집, 2022-08-10~12(1795쪽부터). 시험은 2021-01~06에 했다(Table 3).
- 읽은 곳: 소개 쪽 https://www.usenix.org/conference/usenixsecurity22/presentation/sudhodanan 에서 링크된 논문 PDF https://www.usenix.org/system/files/sec22-sudhodanan.pdf 의 Abstract, 1 Introduction, 2 Background, 4 Account Pre-Hijacking Attacks(4.1, 4.2와 Table 1), 5.2 Results의 Table 3, 6.2 Root Cause & Mitigation(2026-12-29 읽음)
- 종류: 심사 받은 논문(USENIX Security). 더 좋은 자료: 원자료다(이 공격 부류를 이름 붙인 논문). 연결 규칙의 표준 근거는 [[NIST SP 800-63C-4]] 3.8.1이다.

## 핵심
1. 계정 사전 탈취 공격은 공격자가 피해자가 계정을 만들기 전에 어떤 행동을 해 두어, 피해자가 계정을 만들거나 복구한 뒤 공격자가 쉽게 접근하게 되는 공격의 부류다. 공격자는 피해자의 이메일 주소만 안다고 가정한다(Abstract).
2. 공격은 세 단계다. 사전 탈취(공격자가 피해자의 식별자로 계정을 만드는 등 준비), 피해자 행동(피해자가 같은 식별자로 계정을 만들거나 복구), 공격(공격자가 계정에 접근)이다(4).
3. 다섯 공격: Classic-Federated Merge, Unexpired Session, Trojan Identifier, Unexpired Email Change, Non-verifying IdP(4.1~4.5, Table 1).
4. Classic-Federated Merge: 공격자가 피해자 이메일과 자기 비밀번호로 일반 가입을 해 두고, 피해자가 나중에 SSO로 가입하면 서비스가 이메일이 같다는 것만 보고 두 계정을 합쳐 둘 다 접근하게 된다. 전제는 서비스가 일반 가입과 연합 가입을 함께 받고, 이메일을 계정 식별자로 쓰며, 기존 계정에 연합 신원을 잇게 하는 것이다(4.1).
5. Unexpired Session: 공격자가 만든 계정의 세션을 살려 두면, 피해자가 비밀번호를 재설정해도 세션이 끊기지 않아 접근이 남는다(4.2).
6. 2021-01~06에 서비스 75개를 시험해 적어도 35개가 하나 이상에 취약했다. 공격 252번 가운데 56번이 통했다(Abstract, Table 3).
7. 근본 원인은 주장된 식별자의 소유를 확인하지 않는 것이다. 많은 서비스가 확인을 비동기로 해서 확인 전에 계정 기능 일부를 쓰게 한다. 확인 메일을 보내 확인을 마칠 때까지 계정과 관련된 다른 행동을 막으면 모든 공격을 막을 수 있다. 서비스가 IdP의 확인에 기대면 IdP가 확인했다는 강한 보증을 받아야 한다(6.2.1).
8. 심층 방어(6.2.2): 비밀번호를 재설정하면 다른 세션과 인증 토큰을 모두 끊고, 보류 중인 이메일 변경을 취소하고, 연결된 연합 신원·보조 이메일·전화번호를 보여 주고 남길 것을 고르게 한다. 일반 가입 계정과 연합 가입 계정을 합칠 때는 사용자가 두 계정을 모두 지금 쥐고 있는지 확인한다(예: 같은 이메일의 일반 계정이 있으면 그 비밀번호를 넣거나 재설정하게 함). 확인되지 않은 계정은 빨리 정리한다. 다중 인증을 켜면 막을 수 있고, 켤 때 그 전 세션을 끊는다.

## 어디에 쓸까
- CleverAIFox/aind#188 회원 체계: 소셜 로그인과 자체 가입을 함께 둘 때 이메일 일치만으로 계정을 합치지 않는 근거, 가입 직후 이메일·전화번호 확인 전 기능 제한의 근거.
- [[계정 사전 탈취]] 정의의 근거.
