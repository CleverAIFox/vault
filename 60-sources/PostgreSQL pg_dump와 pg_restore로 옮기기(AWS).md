---
type: source
created: 2026-12-27
area: [operations, maintenance]
subject: [ccs/information-systems]
tags: [company/amazon]
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.aws.amazon.com/dms/latest/sbs/chap-manageddatabases.postgresql-rds-postgresql-full-load-pd_dump.html
creator: ["Amazon Web Services"]
claim: PostgreSQL을 pg_dump와 pg_restore로 옮기는 방법은 DB 크기가 100GB보다 작고 메타데이터까지 옮기며 표가 비교적 많을 때 알맞고, 100GB보다 크거나 중단을 피해야 할 때는 알맞지 않을 수 있다. 걸리는 시간은 DB 크기, 병렬 작업 수, 내보내기·다시 넣기를 돌리는 인스턴스의 자원에 달렸다.
checked: 2026-12-27
---
# PostgreSQL pg_dump와 pg_restore로 옮기기(AWS)

> 한 줄 요약: AWS DMS 단계별 안내서 묶음의 「PostgreSQL pg_dump and pg_restore utility」 쪽이다. 내보내고 다시 넣는 방법이 알맞은 조건으로 DB 크기 100GB를 든다.

## 출처
- 기관: Amazon Web Services
- 원제: PostgreSQL pg_dump and pg_restore utility
- 읽은 곳: 쪽 전체(2026-12-27). 쪽에는 날짜와 판 표시가 없다. 주소 경로(`/dms/latest/sbs/`)로 보아 AWS DMS Step-by-Step 안내서에 속하지만 쪽 본문에는 안내서 이름이 없다.

## 핵심
1. 알맞은 경우: DB 크기가 100GB보다 작다. 표 데이터와 함께 DB 메타데이터도 옮긴다. 옮길 표가 비교적 많다.
2. 알맞지 않을 수 있는 경우: DB 크기가 100GB보다 크다. 중단을 피하고 싶다.
3. 걸리는 시간은 원본 DB 크기, 작업 수, pg_dump·pg_restore를 돌리는 인스턴스의 자원에 달렸다.
4. 이 쪽은 AWS DMS와 비교하지 않는다. 100GB 기준의 근거(측정·사례)도 대지 않는다.
5. 내보낸 파일이 차지할 디스크 공간은 말하지 않는다.

## 절차 요약
- 내보내기: `pg_dump -Fc -b -v -f <파일> -d <DB>`. `-Fc`는 pg_restore로 넣을 수 있는 사용자 지정 형식, `-b`는 대형 객체를 포함한다.
- 대상 DB를 `create database`로 만든다.
- 다시 넣기: `pg_restore -v -d <DB> -j 2 <파일>`. `-j 2`는 병렬 작업 2개다.
- 역할과 사용자(선택): `pg_dumpall -g --no-role-passwords`로 내보내고 `psql -f`로 넣는다.
- 트리거·제약을 끄는 단계는 없다.

## 어디에 쓸까
- [[maat PostgreSQL 주 버전 올리기]]: 내보내고 다시 넣기와 pg_upgrade를 가르는 크기 기준의 현업 근거
- [[PostgreSQL 주 버전 올리기]]
