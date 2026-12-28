---
type: source
created: 2026-12-28
area: ["operations"]
subject: ["ccs/information-systems"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html
creator: ["Oracle"]
claim: "Always Free Autonomous AI Database는 테넌시당 두 개까지, 한 개에 20GB와 동시 세션 30을 주며, 7일 동안 쓰지 않으면 저절로 멈추고 멈춘 채 누적 90일이 지나면 회수되어 영구히 지워질 수 있다."
checked: 2026-12-28
---
# Always Free Autonomous AI Database(Oracle)

> 한 줄 요약: Always Free Autonomous AI Database는 테넌시당 두 개까지, 한 개에 20GB와 동시 세션 30을 주며, 7일 동안 쓰지 않으면 저절로 멈추고 멈춘 채 누적 90일이 지나면 회수되어 영구히 지워질 수 있다.

## 출처
- Autonomous AI Database Serverless 문서의 Always Free 자원 제한과 유휴 감시 절이다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html, 2026-12-28

## 핵심
1. 저장은 데이터베이스마다 20GB, 동시 세션은 최대 30, 인스턴스는 테넌시당 최대 2개다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html#GUID-F2988285-6445-41DB-9A25-95F2A47750BA)
2. HTTP 쪽(APEX, ORDS, Database Actions)은 동시 사용자 약 3~6명까지이고, 넘으면 HTTP 429 같은 오류가 날 수 있다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html#GUID-F2988285-6445-41DB-9A25-95F2A47750BA)
3. 7일 동안 쓰지 않으면 데이터를 보존한 채 저절로 멈춘다. SQL*Net이나 HTTPS로 접속해 SQL을 실행하면 측정이 0으로 돌아간다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html#GUID-2BC23435-1729-47CE-A9CE-4263CC570234)
4. 멈춘 채 누적 90일 동안 쓰지 않으면 회수되어 영구히 지워질 수 있다. 시작하면 측정이 0으로 돌아간다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html#GUID-2BC23435-1729-47CE-A9CE-4263CC570234)
5. 장기 백업과 수동 백업, 복원을 지원하지 않는다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html#GUID-22A68B00-8738-40E3-BA06-123F10CFEB7B)
6. 홈 리전에서만 만들 수 있다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-always-free.html#GUID-D1FA0B81-6B8C-4F2A-B477-585225FEC744)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.
- 문서끼리 다른 곳: 이 쪽은 최대 동시 세션을 30으로 적고, [[Oracle Cloud Always Free 자원(Oracle)]]는 20으로 적는다. 두 쪽 모두 차이를 설명하지 않는다(2026-12-28 확인).

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
