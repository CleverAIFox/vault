---
type: source
created: 2026-12-27
area: [operations]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://github.com/docker-library/postgres/pull/1259
creator: ["tianon"]
claim: PostgreSQL 공식 Docker 이미지는 18부터 PGDATA를 /var/lib/postgresql/<주 버전>/docker로, VOLUME을 /var/lib/postgresql로 바꿨다. 옛 폴더에 데이터가 있으면 옮기지 않고 오류로 멈춘다.
checked: 2026-12-27
---
# PostgreSQL 18 공식 이미지의 판별 데이터 폴더(docker-library)

> 한 줄 요약: docker-library/postgres PR #1259. 18부터 데이터 폴더가 주 버전마다 달라져, 주 버전을 올리면 새 폴더(빈 DB)에서 시작한다.

## 출처
- GitHub docker-library/postgres PR #1259 「Change PGDATA in 18+ to /var/lib/postgresql/MAJOR/docker」. 작성 tianon(2024-07-08 열림), 병합 yosifkit. 병합 줄 옆에 2025-06-06이 보인다(쪽이 병합일이라고 이름 붙이지는 않는다). 2025-06-04에 제목의 「17+」를 「18+」로 바꿨다.
- 읽은 곳: PR 설명과 대화(2026-12-27).

## 핵심
1. 바꾼 것: 「this changes PGDATA to /var/lib/postgresql/MAJOR/docker」, 「This also changes the VOLUME to /var/lib/postgresql」.
2. 범위: 큰 호환성 깨짐이라 18 이상에만 적용한다.
3. 까닭: Debian의 pg_ctlcluster/postgresql-common 관례에 맞추고, pg_upgrade로 주 버전을 올리기 쉽게 한다.
4. 옛 방식 유지: `PGDATA=/var/lib/postgresql/data`를 환경 변수로 주면 된다.
5. 검토에서 정한 것: 시작 스크립트는 옛 판 데이터를 찾으면 옮기지 않고 오류로 멈춘다(/var/lib/postgresql, /var/lib/postgresql/data, /var/lib/postgresql/*/docker의 PG_VERSION을 본다).
6. 검토자가 적은 단점: 올리지 않고 새 주 버전으로 띄우면 빈 DB가 보여 「데이터가 다 사라졌다」는 보고가 나올 수 있다.

## 어디에 쓸까
- CleverAIFox/ptah ADR-0005(포맷 뒤 복구)의 「공식 이미지는 18부터 판마다 다른 폴더」.
- [[maat PostgreSQL 주 버전 올리기]], [[PostgreSQL 주 버전 올리기(PostgreSQL)]]
- #172
