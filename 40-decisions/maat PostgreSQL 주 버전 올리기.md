---
type: decision
created: 2026-12-27
area: [operations, maintenance]
subject: [ccs/information-systems]
tags: []
status: accepted
derives_from: ["[[PostgreSQL 주 버전 올리기(PostgreSQL)]]", "[[RDS PostgreSQL 주 버전 올리기와 블루·그린 배포(AWS)]]", "[[PostgreSQL pg_dump와 pg_restore로 옮기기(AWS)]]"]
supersedes: []
---
# maat PostgreSQL 주 버전 올리기

> 한 줄 요약: DB 크기가 50GB까지는 내보내고 다시 넣고, 넘으면 pg_upgrade를 쓴다. 올리기 전에 복사본으로 연습해 너무 오래 걸리면 50GB 아래라도 pg_upgrade로 바꾼다. 논리 복제는 쓰지 않는다. 옮긴 뒤 행 수를 대조하고, 확인이 끝날 때까지 옛 볼륨을 지우지 않는다.

## 맥락
- maat는 PostgreSQL을 쓴다. 주 버전은 내부 저장 형식이 바뀔 수 있어 실행 파일만 바꿔서는 안 되고 데이터를 옮겨야 한다([[PostgreSQL 주 버전 올리기]]).
- maat는 무중단 서비스가 아니다. 올리는 동안 서버를 멈출 수 있다.

## 선택지
| 선택지 | 장점 | 단점 |
| --- | --- | --- |
| 내보내고 다시 넣기(pg_dumpall) | 절차가 가장 단순하다. 옛 설치를 그대로 남겨 되돌리기 쉽다 | 느리다. 데이터가 클수록 멈추는 시간이 길다 |
| pg_upgrade | 옛 데이터 파일을 다시 써서 빠르다(특히 `--link`) | `--link`로 새 클러스터를 시작하면 옛 클러스터를 쓸 수 없다. 외부 모듈 호환은 검사하지 않는다 |
| 논리 복제(블루/그린) | 전환 때 중단이 몇 초뿐이다 | 대기 서버를 따로 띄우고 맞춰야 한다. DDL·시퀀스·대형 객체가 복제되지 않는 제약이 있다 |

근거: [[PostgreSQL 주 버전 올리기(PostgreSQL)]], [[RDS PostgreSQL 주 버전 올리기와 블루·그린 배포(AWS)]], [[PostgreSQL pg_dump와 pg_restore로 옮기기(AWS)]].

## 결정
사용자 결정(2026-12-27).
1. **DB 크기(`pg_database_size`)가 50GB까지는 내보내고 다시 넣는다.** 새 버전의 pg_dumpall로 내보내고 새 클러스터에 넣는다. 내보내는 동안 쓰기를 막는다(공식 문서: 바뀐 데이터는 백업에 들어가지 않는다).
2. **50GB를 넘으면 pg_upgrade를 쓴다.** 이전 판은 기준 시간을 정하지 않았으나 사용자 결정(2026-12-27)으로 크기 기준을 정했다.
   - 현업 기준은 100GB다. AWS 안내서는 pg_dump·pg_restore가 100GB보다 작은 DB에 알맞고, 100GB보다 크면 알맞지 않을 수 있다고 한다([[PostgreSQL pg_dump와 pg_restore로 옮기기(AWS)]]). 이 안내서는 100GB의 근거를 대지 않는다.
   - 50GB로 낮춘 이유: 옮기는 동안 옛 데이터, 내보낸 파일, 새 데이터가 함께 있어 최대 DB 크기의 3배 공간이 든다(사용자 추정). 맥의 여유 공간이 360GB(2026-12-27)라 100GB면 300GB가 들어 빠듯하다.
   - 실제로 올리기 전에 복사본으로 연습한다. 연습에서 너무 오래 걸리면 50GB 아래라도 pg_upgrade로 바꾼다.
   - pg_upgrade에서 옛 볼륨을 남기려면 옛 클러스터를 바꾸지 않는 `--copy`(기본)나 `--clone`을 쓴다. `--link`나 `--swap`을 쓰면 옛 클러스터를 다시 쓸 수 없으므로, 그때는 먼저 백업을 떠 둔다.
3. **논리 복제는 쓰지 않는다.** 무중단 서비스가 아니므로 대기 서버와 복제 제약을 감수할 까닭이 없다.
4. **옮긴 뒤 표마다 행 수를 옛 DB와 대조한다.**
5. **확인이 끝날 때까지 옛 볼륨을 지우지 않는다.** 공식 문서도 옛 설치를 지우지 말고 이름을 바꿔 두라고 하고, pg_upgrade는 결과에 만족한 뒤에 옛 클러스터를 지우라고 한다.

## 결과
- 좋은 점: 절차가 단순하고, 옛 볼륨이 남아 있어 언제든 되돌릴 수 있다.
- 감수하는 점: 올리는 동안 서비스가 멈춘다. 행 수 대조는 행의 내용까지 같은지는 보지 않는다.
- pg_upgrade로 옮긴 뒤에는 공식 문서대로 `vacuumdb --all --analyze-in-stages --missing-stats-only`와 `vacuumdb --all --analyze-only`로 통계를 다시 모은다.
