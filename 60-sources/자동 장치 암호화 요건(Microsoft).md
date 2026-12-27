---
type: source
created: 2026-12-25
area: [security]
subject: [ccs/security-and-privacy]
tags: [company/microsoft]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-bitlocker
creator: ["Microsoft"]
claim: Windows 11 24H2부터 BitLocker 자동 장치 암호화는 Modern Standby·HSTI 요건과 허용되지 않은 DMA 인터페이스 요건이 빠졌고, TPM과 UEFI 보안 부팅은 여전히 필요하다.
checked: 2026-12-25
---
# 자동 장치 암호화 요건(Microsoft)

> 한 줄 요약: Microsoft Learn의 OEM용 BitLocker 문서. 24H2에서 자동 장치 암호화의 하드웨어 요건이 줄었다. dotfiles 윈도우 체크리스트 H3의 근거다.

## 출처
- Microsoft, "BitLocker drive encryption in Windows 11 for OEMs"(Microsoft Learn, ms.date 2023-04-26, 갱신 2025-08-12). 2026-12-25에 페이지를 직접 읽음.

## 핵심
1. Windows 11 24H2부터 자동 장치 암호화(Auto-DE)는 HSTI/Modern Standby에 기대지 않고, 신뢰하지 않는 DMA 버스·인터페이스가 있어도 켜진다. Windows IoT 판에는 이 변경이 적용되지 않는다.
2. 남은 조건은 TPM(1.2 또는 2.0) 있음, UEFI 보안 부팅 켜짐, 플랫폼 보안 부팅 켜짐이다. 시험 항목은 PCR 7을 지원하는 TPM, 보안 부팅, 부팅에 필요한 것 외 250MB 여유 공간을 든다.
3. 자동 암호화는 첫 설정(OOBE)에서 시작하지만, Microsoft 계정이나 Azure AD 계정으로 로그인해야 보호가 켜진다. 그 전까지는 보호가 일시 중지 상태다. 로컬 계정이면 자동으로 켜지지 않고 BitLocker 제어판에서 손으로 켤 수 있다.

## 절별 요약
| 요건 | 24H2 전 | 24H2부터 |
| --- | --- | --- |
| TPM(1.2 또는 2.0) | 필요 | 필요 |
| UEFI 보안 부팅 | 필요 | 필요 |
| Modern Standby 또는 HSTI 준수 | 필요 | 빠짐 |
| 허용되지 않은 DMA 인터페이스 없음 | 필요 | 빠짐 |

- 지원 여부 확인: 관리자 권한으로 시스템 정보를 열고 System Summary의 "Device Encryption Support"를 본다. 켜지지 않은 이유가 거기 나온다.
- 확장 카드 때문에 OROM UEFI 드라이버가 로드되면 PCR7 바인딩을 쓰지 않지만, 일반 UEFI PCR 프로필(0,2,4,11)로도 BitLocker는 안전하다고 적었다.
- 24H2 전 DMA 문제는 OEM이 `AllowedBuses` 레지스트리 키에 버스를 등록해 풀었는데, 24H2부터는 필요 없다.
- 이 문서는 OEM용이다. Windows 판(Home/Pro)별로 "장치 암호화"와 "BitLocker" 화면이 어떻게 나뉘는지는 이 문서에 없다(확인 필요).

## 이슈의 기록과 다른 점
- 이슈의 "요건 완화(24H2)"와 같다. 문서는 Modern Standby만이 아니라 DMA 요건도 함께 빠졌다고 적는다.

## 내 생각
- H3의 "24H2부터 Modern Standby 요건이 빠져 이 기기도 대상"과 "TPM과 보안 부팅이 켜져 있어야 한다"는 이 문서와 맞다. 다만 Legion Y540의 PSREF 사양표에는 TPM 줄이 없어, 기기에서 TPM이 켜져 있는지 직접 봐야 한다(추정).
- 로컬 계정이면 자동 암호화가 켜지지 않는다는 점을 H3에 적어 두면, "왜 안 켜졌나"를 덜 헤맨다.

## 어디에 쓸까
- [[13 보안]]
- [[심층 방어]]
