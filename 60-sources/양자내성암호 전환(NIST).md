---
type: source
created: 2026-12-25
area: [security]
subject: [ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://csrc.nist.gov/pubs/ir/8547/final
creator: ["Dustin Moody", "Ray Perlner", "Andrew Regenscheid", "Angela Robinson", "David Cooper"]
claim: NIST는 양자 컴퓨터에 취약한 공개키 암호를 2030년 뒤 deprecated로, 2035년 뒤 disallowed로 바꾸고 FIPS 203·204·205로 옮기게 한다.
checked: 2026-12-25
archive: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
---
# 양자내성암호 전환(NIST)

> 한 줄 요약: RSA·타원곡선 같은 공개키 암호를 양자내성암호로 바꾸는 일정을 정한 NIST 보고서다.

## 출처
- 기관: NIST. 저자 Moody, Perlner, Regenscheid, Robinson, Cooper
- 원제: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
- 판: 최종본 2026-10. 초안(2024-11-12)은 2026-10-27에 대체됐다.
- 확인 범위: 2026-12-25에 최종본 PDF 본문을 읽었다.

## 핵심
1. 양자에 취약한 공개키 암호는 2030년 뒤 deprecated, 2035년 뒤 disallowed가 된다.
2. 연방 기관의 가장 민감한 시스템은 키 설정을 2030년 말, 서명을 2031년 말까지 옮긴다.
3. 옮겨 갈 표준은 FIPS 203(ML-KEM), FIPS 204(ML-DSA), FIPS 205(SLH-DSA)다.

## 절별 요약
- 2번의 기한은 행정명령 EO 14412와 OMB 메모 M-26-15에서 온다.
- 예전 SP 800-57은 112비트 공개키를 2031-01-01에 금지할 예정이었다. 이 보고서가 일정을 바꿨다.
- deprecated는 위험을 알고 계속 쓸 수 있다는 뜻이다. disallowed는 더 쓸 수 없다는 뜻이다.
- 고전 암호와 양자내성암호를 함께 쓰는 하이브리드는 대개 임시 수단으로 본다. 구현을 복잡하게 하므로, 나중에 양자내성암호만 쓰는 단계로 다시 옮긴다.

## 어디에 쓸까
- 인증·암호 설계에서 공개키 알고리즘을 언제까지 쓸 수 있는지 판단할 때 쓴다.
- 보존(2026-12-27 조사, 지금 기대는 노트·ADR 없음). 꺼내 볼 때: aind ADR-0012의 서명 알고리즘(ES256)을 다시 볼 때. 늦어도 NIST가 이 계열을 deprecated로 바꾸는 2030년 전.
