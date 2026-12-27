---
type: incident
created: 2026-12-27
area: [operations, configuration]
subject: [ccs/information-systems]
tags: []
detected_by: review
project: []
prevented_by: ["https://github.com/CleverAIFox/maat/pull/72"]
derives_from: []
---
# DB 준비 검사가 준비 안 된 서버를 준비됐다고 봄

> 한 줄 요약: maat `compose.yaml`의 PostgreSQL 상태 확인이 소켓을 봐서, 이미지가 처음 켤 때 잠깐 띄우는 준비용 서버를 준비가 끝난 것으로 잘못 볼 수 있었다.

## 무슨 일이 있었나(시간순)
- Ptah 기획 중에 찾았다(CleverAIFox/maat#70 근거 칸). 이 결함으로 실제로 실패한 기록은 없다.
- 2026-12-27: maat#72에서 상태 확인을 TCP(`-h 127.0.0.1`)로 바꾸고, 컨테이너를 다시 만들어 Healthy가 되는 것을 확인했다.

## 영향
- 실제 피해 기록은 없다. 첫 실행에서 앱이나 시험이 초기화 중인 DB에 붙을 수 있었다.

## 원인(왜 다섯 번)
1. 왜 잘못 봤나: PostgreSQL 이미지는 처음 켤 때 init 스크립트를 돌리려고 소켓만 여는 서버를 잠깐 띄운다. 소켓으로 보면 그 서버가 응답한다(maat#72).
2. 왜 소켓으로 봤나: 「확인 필요」. 기록에 없다.
3. 함께 안 것: `pg_isready`는 `pg_hba.conf`가 연결을 거부해도 서버가 응답하면 성공으로 본다(maat#72). 준비 검사는 "응답한다"까지만 보장한다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| 상태 확인을 TCP(`-h 127.0.0.1`)로 본다(maat#72) | 장치 | 끝남 |
| 템플릿에 PostgreSQL을 넣을 때 같은 설정을 쓴다(CleverAIFox/aind#118) | 장치 | 아니오 |
