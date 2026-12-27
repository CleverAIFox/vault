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
url: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html
creator: ["Amazon Web Services"]
claim: RDS for PostgreSQL은 주 버전을 pg_upgrade로 올리며 끝날 때까지 중단이 생기고 올린 뒤에는 되돌릴 수 없어 올리기 전 스냅숏으로 새 DB를 만들어야 하지만, 블루/그린 배포로 주 버전을 올리면 논리 복제로 맞춘 그린 환경으로 보통 1분 안에 전환한다.
checked: 2026-12-27
---
# RDS PostgreSQL 주 버전 올리기와 블루·그린 배포(AWS)

> 한 줄 요약: Amazon RDS for PostgreSQL에서 주 버전을 올리는 두 길, 제자리 올리기(pg_upgrade)와 블루/그린 배포를 적은 AWS 공식 문서다.

## 출처
- 기관: Amazon Web Services, Amazon RDS User Guide
- 읽은 쪽(2026-12-27, 쪽에 날짜 표시 없음):
  - Upgrading the PostgreSQL DB engine for Amazon RDS(`USER_UpgradeDBInstance.PostgreSQL.html`): 고려 사항 절
  - Choosing a major version for an RDS for PostgreSQL upgrade(`USER_UpgradeDBInstance.PostgreSQL.MajorVersion.html`): 올릴 수 있는 대상 표
  - How to perform a major version upgrade for RDS for PostgreSQL(`USER_UpgradeDBInstance.PostgreSQL.MajorVersion.Process.html`): 사전 점검 목록까지
  - Overview of Amazon RDS Blue/Green Deployments(`blue-green-deployments-overview.html`)
  - Limitations and considerations for Amazon RDS blue/green deployments(`blue-green-deployments-considerations.html`): PostgreSQL 절
  - PostgreSQL replication methods for blue/green deployments(`blue-green-deployments-replication-type.html`)
- 사전 점검 목록 뒤의 콘솔·CLI 절차 절은 읽지 않았다.

## 핵심
1. **제자리 올리기.** RDS는 PostgreSQL 문서의 pg_upgrade로 올린다. 백업 보존 기간이 0보다 크면 올리기 전과 후에 DB 스냅숏을 하나씩 뜬다. 실패하면 올리기 전 스냅숏으로 옛 버전 DB를 만들 수 있다(Considerations for PostgreSQL upgrades).
2. 같은 리전의 읽기 복제본도 함께 올라가고, 올리기가 끝날 때까지 중단이 생긴다. 올린 뒤에는 이전 엔진 버전으로 되돌릴 수 없다. 돌아가려면 올리기 전 스냅숏으로 새 DB를 만들어야 한다(같은 절).
3. **사전 점검(권장 절차).** 새 버전용 매개변수 그룹, 인스턴스 클래스 호환, 열린 준비 트랜잭션 정리, `reg*` 자료형(regtype·regclass 제외) 제거, 무효 DB 정리, 논리 복제 슬롯 처리(17 이전 원본은 슬롯이 있으면 올릴 수 없다), 대형 객체(수백만 개면 메모리 부족으로 실패할 수 있다), 확장 갱신·제거, 올리기 전 백업을 든다(How to perform a major version upgrade).
4. **블루/그린 배포.** 운영 환경(블루)을 복사한 준비 환경(그린)을 만들고 동기화를 유지한다. 그린에서 주 버전을 올리고 시험한 뒤 전환한다. 전환은 보통 1분 안이며 데이터 손실이 없고 앱을 바꿀 필요가 없다고 적는다. 시험하는 동안 그린 DB는 읽기 전용으로 두라고 권한다(Overview).
5. **블루/그린의 복제 방식.** 보통은 물리 복제를 쓰지만, 만들 때 주 버전 올리기를 요청하면 논리 복제를 쓴다(16.1 이상, 15.4·14.9·13.12·12.16·11.21 이상). 그보다 낮은 원본 버전은 블루/그린으로 주 버전을 올릴 수 없다(PostgreSQL replication methods).
6. **논리 복제 블루/그린의 제약(일부).** DDL(`CREATE TABLE` 등)은 복제되지 않는다. 시퀀스는 동기화되지 않고 전환 때 RDS가 그린의 시퀀스 값을 올린다. 배포를 시작한 뒤 만들거나 바꾼 대형 객체는 복제되지 않고, 감지되면 그린 DB가 "Replication degraded"가 되어 지우고 다시 만들어야 한다. 기본 키가 없는 표는 UPDATE·DELETE를 할 수 없다. 구체화 뷰는 그린에서 자동으로 새로 고쳐지지 않는다(Limitations and considerations).

## 내 생각
- 제자리 올리기는 되돌릴 수 없으므로, 되돌릴 길은 올리기 전 스냅숏이다. 직접 운영하는 PostgreSQL에서 옛 볼륨을 남겨 두는 것과 같은 역할이다.
- 블루/그린은 무중단에 가까운 전환을 주는 대신 DDL, 시퀀스, 대형 객체, 기본 키 같은 제약을 받는다.

## 어디에 쓸까
- [[PostgreSQL 주 버전 올리기]]
