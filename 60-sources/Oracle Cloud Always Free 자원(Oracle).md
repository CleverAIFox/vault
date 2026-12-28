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
url: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
creator: ["Oracle"]
claim: "Oracle Cloud Infrastructure의 모든 테넌시는 Always Free로 Autonomous AI Database 두 개(각 20 GB, 동시 세션 20)와 Object Storage 20 GB·월 50,000건 API 요청을 받으며, 무료 체험이 끝날 때 20 GB를 넘게 쓰고 있으면 객체가 모두 지워진다."
checked: 2026-12-28
---
# Oracle Cloud Always Free 자원(Oracle)

> 한 줄 요약: Oracle Cloud Infrastructure의 모든 테넌시는 Always Free로 Autonomous AI Database 두 개(각 20 GB, 동시 세션 20)와 Object Storage 20 GB·월 50,000건 API 요청을 받으며, 무료 체험이 끝날 때 20 GB를 넘게 쓰고 있으면 객체가 모두 지워진다.

## 출처
- OCI 문서 「Always Free Resources」의 데이터베이스·Object Storage 항목이다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm, 2026-12-28

## 핵심
1. 모든 테넌시가 Always Free Autonomous AI Database 두 개를 받는다 (https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#freetier_topic_Always_Free_Resources_Oracle_Database)
2. Always Free Autonomous AI Database 한 개는 프로세서 1개, 저장 20 GB이고 둘 다 늘릴 수 없으며, 최대 동시 세션은 20으로 적혀 있다 (https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#Details_of_the_Always_Free_Oracle_Autonomous_Database_instance)
3. 체험이 끝나 Always Free만 남은 계정은 Standard·Infrequent Access·Archive 계층을 합쳐 20 GB를 쓰고, 유료·체험 계정은 계층마다 10 GB를 쓴다. 두 경우 모두 Object Storage API 요청은 월 50,000건이다 (https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#Details_of_the_Always_Free_Object_Storage_resources)
4. 체험이 끝날 때 20 GB를 넘게 쓰고 있으면 객체가 모두 지워진다 (https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#Details_of_the_Always_Free_Object_Storage_resources)
5. 이 페이지의 7일 유휴 회수 규칙은 컴퓨트 인스턴스에 대한 것이고, Autonomous AI Database의 정지·회수 기간은 적혀 있지 않다 (https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#compute__idleinstances)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.
- 문서끼리 다른 곳: 이 쪽은 Always Free Autonomous AI Database의 최대 동시 세션을 20으로 적고, [[Always Free Autonomous AI Database(Oracle)]]는 30으로 적는다. 두 쪽 모두 차이를 설명하지 않는다(2026-12-28 확인). 7일 정지·90일 회수도 이 쪽에는 없고 그 쪽에만 있다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
