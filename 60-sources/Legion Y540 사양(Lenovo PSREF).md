---
type: source
created: 2026-12-25
area: [operations]
subject: [ccs/computer-systems-organization]
tags: []
dc_type: Text
access: public
basis: claim
url: https://psref.lenovo.com/syspool/Sys/PDF/Legion/Lenovo_Legion_Y540_15IRH/Lenovo_Legion_Y540_15IRH_Spec.html
creator: ["Lenovo"]
part_of: []
claim: Lenovo PSREF의 Legion Y540-15IRH 사양표는 지문 센서 항목을 No fingerprint reader로 적는다.
checked: 2026-12-25
archive:
---
# Legion Y540 사양(Lenovo PSREF)

> 한 줄 요약: Lenovo의 제품 사양 참고 자료(PSREF) 중 Legion Y540-15IRH 사양표. dotfiles 윈도우 체크리스트 H4("Y540에는 지문 센서가 없어 PIN만 쓴다")의 근거다.

## 출처
- Lenovo, PSREF "Lenovo Legion Y540-15IRH" 사양표(HTML), Last Modify Time 2021-02-04 13:11:06. 2026-12-25에 페이지를 직접 읽음.

## 핵심 세 줄
1. Security & Privacy 절의 Fingerprint Reader 줄이 "No fingerprint reader"다.
2. 같은 절의 다른 줄은 Physical Locks(Kensington Security Slot)와 BIOS Security(전원 켜기·관리자·하드 디스크 암호)뿐이다. TPM 줄은 없다.
3. 출고 OS 선택지는 Windows 10 Home 64, Windows 10 Pro 64, FreeDOS. 카메라는 720p 고정 초점이다.

## 절별 요약
- 프로세서는 9세대 Intel Core i5/i7(예 i7-9750H), 그래픽은 GTX 1660 Ti 또는 RTX 2060 등 구성이 여럿이다.
- 배터리는 내장 57Wh.

## 이슈의 기록과 다른 점
- 이슈는 "Y540"이라고만 적었다. 오늘 확인한 사양표는 15인치 모델 Y540-15IRH의 것이다. 실제 기기가 이 모델인지는 기기의 모델 번호로 확인해야 한다(확인 필요). 다른 Y540 모델(예 17인치)이 PSREF에 따로 있는지는 보지 않았다.

## 내 생각
- 사양표에 지문 센서가 없으므로 Windows Hello는 PIN만 쓴다는 H4는 맞다. 카메라도 적외선 언급 없이 720p 고정 초점이라 얼굴 인식도 기대하지 않는다(추정).
- TPM이 사양표에 없으니, 장치 암호화(H3) 전에 기기에서 TPM 상태를 직접 확인한다. 9세대 Intel 플랫폼이면 펌웨어 TPM이 있을 가능성이 크다(추정, 확인 필요).

## 어디에 쓸까
- [[06 운영]]
- [[13 보안]]
