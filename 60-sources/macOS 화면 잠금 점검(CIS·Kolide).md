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
url: https://www.tenable.com/audits/items/CIS_Apple_macOS_26_Tahoe_v1.0.0_L1.audit:aecee681830ecbe00552801b611b5b32
creator: ["Center for Internet Security", "Tenable", "Kolide"]
claim: CIS macOS 26 Tahoe 벤치마크는 화면 보호기 시작이나 화면 꺼짐 뒤 0초 또는 5초 안에 암호를 요구하라고 권고하고, Kolide의 macOS 화면 잠금 점검은 그보다 느슨한 5분(300초) 이하 유예를 통과로 본다.
checked: 2026-12-25
---
# macOS 화면 잠금 점검(CIS·Kolide)

> 한 줄 요약: 화면 잠금 권고 값(CIS)과 그것을 원격으로 점검하는 방법(Kolide)을 공개 자료 범위에서 정리했다. dotfiles 맥 체크리스트 H4의 근거다.

## 출처
- CIS, Apple macOS 벤치마크 목록 페이지(https://www.cisecurity.org/benchmark/apple_os). 2026-12-25에 읽음. 최근 판으로 macOS 27 Golden Gate 1.0.0, macOS 26 Tahoe 2.0.0, macOS 15.0 Sequoia 3.0.0 등이 있다. PDF는 비상업 용도로 무료라고 되어 있으나 내려받기 양식을 거쳐야 해 열지 않았다.
- Tenable, "CIS Apple macOS 26 Tahoe v1.0.0 L1" 감사 파일 항목 2.11.2와 2.11.1(공개 페이지). CIS 벤치마크 본문을 옮긴 설명·조치 절이 있다. 2026-12-25에 직접 읽음. 이 감사 파일은 벤치마크 1.0.0 기준이고, CIS 목록의 최신판 2.0.0과 다르다. CIS 벤치마크 원문은 열지 않았고, 이 감사 파일로 옮긴 자료를 읽음.
- Kolide, "New Check/Inventory: macOS Screenlock", "How Kolide Built Its macOS Screenlock Check", 인벤토리 속성 "Mac Screenlock Configs" 페이지. 글에 날짜 표시 없음(본문의 sysadminctl 출력 시각이 2020-07-06). 2026-12-25에 직접 읽음.

## 핵심
1. CIS 2.11.2(macOS 26 Tahoe 1.0.0 L1): System Settings > Lock Screen의 "Require password after screensaver begins or display is turned off"를 0초나 5초로 둔다(한국어 화면 이름은 확인 필요). 명령은 `sysadminctl -screenLock immediate`(또는 `5 seconds`)에 관리자 암호를 붙이고, 프로파일로는 `com.apple.screensaver`의 `askForPassword`=true, `askForPasswordDelay`=0 또는 5.
2. CIS 2.11.1: 화면 보호기 비활성 간격을 15분(900초) 이하로 둔다. 프로파일 키는 `idleTime`.
3. Kolide 점검은 CIS Catalina 10.15 L1 요구를 바탕으로, 암호 요구가 켜져 있고 유예가 5분 이하이며 10분 안에 잠들거나 화면 보호기가 켜지면 통과로 본다. Live Query 예시는 `grace_period > 300`을 실패로 친다.

## 절별 요약
| 무엇 | 공개로 확인됨 | 확인 못 함 |
| --- | --- | --- |
| CIS 최신판 번호 | 목록 페이지에서 확인 | 최신판(Tahoe 2.0.0, Golden Gate 1.0.0)의 항목 번호와 값 |
| CIS 화면 잠금 값 | Tenable이 옮긴 Tahoe 1.0.0의 2.11.1, 2.11.2 | CIS PDF 원문(내려받기 양식 필요) |
| Kolide 통과 기준 | 블로그 글 두 편(5분 이하, 10분 안 잠자기·화면 보호기) | 현재 Kolide(1Password 산하) 점검의 기준이 그대로인지 |
| 설정이 저장되는 곳 | Kolide 글: macOS 10.13부터 화면 잠금 설정이 plist에서 사용자 키체인으로 옮겨 감 | Apple 공식 설명 |

- Kolide는 이 설정을 읽으려고 macOS 비공개 프레임워크(MobileKeyBag)를 역공학해 osquery 테이블을 만들었다고 적었다. `sysadminctl -screenLock`이 실마리였다고 한다.
- Kolide 인벤토리는 잠금 사용 여부, 유예 시간, 실효 최소 비활성 시간, 전원·배터리별 디스플레이 끄기 시간, 화면 보호기 시간(사용자·관리 프로파일)을 따로 보여 준다.

## 내 생각
- H4의 "즉시"는 CIS 2.11.2의 0초에 해당하고, Kolide 기준(5분 이하)보다 엄격하다. 확인 명령 `sysadminctl -screenLock status`도 CIS 조치 절과 같은 도구다.
- dotfiles는 M7에서 화면 보호기를 쓰지 않고(`idleTime` 0) M2에서 디스플레이를 배터리 2분·전원 5분에 끈다. CIS 2.11.1을 글자 그대로 검사하면 `idleTime` 0은 통과하지 못할 수 있다. 디스플레이 끄기로 잠금이 걸리니 의도는 Kolide 식 "잠자기 또는 화면 보호기" 기준으로 충족한다(추정). 체크리스트에 이 차이를 한 줄 적어 두면 좋다.

## 어디에 쓸까
- [[13 보안]]
- [[심층 방어]]
