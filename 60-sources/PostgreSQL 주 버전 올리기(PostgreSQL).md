---
type: source
created: 2026-12-27
area: [operations, maintenance]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://www.postgresql.org/docs/current/upgrading.html
creator: ["PostgreSQL Global Development Group"]
claim: PostgreSQL 주 버전을 올리는 방법은 셋이다. 내보내고 다시 넣기(pg_dumpall)는 전통적이지만 느리고, pg_upgrade는 옛 사용자 데이터 파일을 다시 써서 빠르며(특히 --link), 논리 복제로 새 버전 대기 서버를 맞춘 뒤 바꾸면 중단이 몇 초뿐이다.
checked: 2026-12-27
---
# PostgreSQL 주 버전 올리기(PostgreSQL)

> 한 줄 요약: PostgreSQL 공식 문서의 「Upgrading a PostgreSQL Cluster」와 pg_upgrade 참조 쪽이다. 주 버전을 올리는 세 방법과 각 방법의 조건을 적는다.

## 출처
- 기관: PostgreSQL Global Development Group
- 원제: 18.6. Upgrading a PostgreSQL Cluster(PostgreSQL 19 문서, current), pg_upgrade 참조 쪽(https://www.postgresql.org/docs/current/pgupgrade.html)
- 읽은 곳: 두 쪽 전체(2026-12-27). 쪽 머리에 "November 19, 2026: PostgreSQL 19 Released!"가 있다. pg_upgrade 쪽이 가리키는 논리 복제 클러스터 올리기 절(29.14)은 읽지 않았다.

## 핵심
1. 버전 번호는 주 번호와 부 번호로 된다(10.1이면 주 10, 부 1). 부 버전은 내부 저장 형식을 바꾸지 않으므로 서버를 멈추고 실행 파일만 바꾸면 된다. 주 버전은 내부 저장 형식이 바뀔 수 있어 데이터를 옮겨야 한다(18.6).
2. 주 버전을 옮기는 전통적 방법은 내보내고 다시 넣기이고 느릴 수 있다. 더 빠른 방법이 pg_upgrade다. 복제 방법도 있다(18.6).
3. 새 주 버전은 사용자에게 보이는 비호환을 들이므로 앱을 고쳐야 할 수 있다. 사이 버전을 건너뛰어 올릴 수 있지만 사이 버전의 출시 노트(특히 "Migration" 절)를 모두 읽으라고 한다. 신중한 사용자는 옛 버전과 새 버전을 함께 설치해 앱을 시험한다(18.6).

## 방법별 요약
- **내보내고 다시 넣기(18.6.1, pg_dumpall):**
  - pg_dumpall 같은 논리 백업 도구를 써야 한다. 파일 시스템 수준 백업은 안 된다.
  - 새 버전의 pg_dump·pg_dumpall을 쓰라고 권한다. 지금의 내보내기 프로그램은 9.2까지의 서버를 읽는다.
  - 백업하는 동안 데이터가 바뀌지 않게 한다. 바뀐 데이터는 백업에 들어가지 않는다.
  - 옛 설치 폴더는 지우지 말고 이름을 바꾸라고 한다. 문제가 생기면 되돌아갈 수 있기 때문이다.
  - 새 서버를 다른 폴더·다른 포트에 띄워 `pg_dumpall -p 5432 | psql -d postgres -p 5433`로 옮기면 중단 시간이 가장 짧다.
- **pg_upgrade(18.6.2, pg_upgrade 쪽):**
  - 주 버전이 바뀌어도 내부 데이터 저장 형식은 드물게 바뀐다는 점을 이용해, 새 시스템 표를 만들고 옛 사용자 데이터 파일을 그대로 다시 쓴다. 9.2 이후 버전에서 지금 주 버전으로 올린다. 몇 분 안에 끝날 수 있고, `--link`에서 특히 빠르다.
  - 옛 클러스터와 새 클러스터의 바이너리 호환을 검사하지만, 외부 모듈의 호환은 검사하지 못한다. `--check`는 클러스터를 검사만 하고 데이터를 바꾸지 않는다.
  - 옮기는 방식: 기본 `--copy`(복사), `--link`(하드 링크: 빠르고 디스크를 덜 쓰지만 새 클러스터를 시작하면 옛 클러스터에 접근할 수 없다), `--clone`(같은 속도·공간 이점에 옛 클러스터를 해치지 않으나 일부 OS·파일 시스템만), `--swap`(관계가 많으면 가장 빠를 수 있으나 파일 옮기기가 시작되면 옛 클러스터에 접근할 수 없다). link·clone·swap은 옛·새 데이터 폴더가 같은 파일 시스템에 있어야 한다.
  - 되돌리기: `--check`만 했거나, `--link`·`--swap`을 쓰지 않았으면 옛 클러스터는 그대로라 다시 시작할 수 있다. `--link`로 새 클러스터를 시작했으면 옛 클러스터를 쓰는 것은 안전하지 않고 백업에서 되살려야 한다.
  - 통계: 대부분의 최적화기 통계를 옮기지만 전부는 아니다. 끝난 뒤 `vacuumdb --all --analyze-in-stages --missing-stats-only`와 `vacuumdb --all --analyze-only`를 돌리라고 한다.
  - 옛 클러스터 지우기: 결과에 만족한 뒤 pg_upgrade가 끝에 알려 주는 스크립트로 옛 데이터 폴더를 지운다.
  - 경고: 클러스터를 올리면 대상이 원본 슈퍼유저가 고른 임의 코드를 실행한다. 원본 슈퍼유저를 믿을 수 있는지 확인한다.
- **복제(18.6.3):**
  - 논리 복제는 서로 다른 주 버전 사이에서 되므로, 새 버전으로 대기 서버를 만들 수 있다. 같은 컴퓨터든 다른 컴퓨터든 된다.
  - 대기 서버가 옛 주 서버를 따라잡으면 주 서버를 바꾸고 옛 인스턴스를 끈다. 이 전환은 중단이 몇 초뿐이다.
  - 내장 논리 복제나 pglogical, Slony, Londiste, Bucardo 같은 외부 시스템으로 할 수 있다.

## 어디에 쓸까
- [[PostgreSQL 주 버전 올리기]]
