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
url: https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-create.html
creator: ["Oracle"]
claim: "Autonomous AI Database의 사용자 암호는 12~30자에 대문자·소문자·숫자를 하나씩 넣어야 하고, 사용자 이름과 따옴표를 넣을 수 없으며, 최근 네 개나 24시간 안에 정한 암호를 다시 쓸 수 없다."
checked: 2026-12-28
---
# Autonomous AI Database 사용자 암호 규칙(Oracle)

> 한 줄 요약: Autonomous AI Database의 사용자 암호는 12~30자에 대문자·소문자·숫자를 하나씩 넣어야 하고, 사용자 이름과 따옴표를 넣을 수 없으며, 최근 네 개나 24시간 안에 정한 암호를 다시 쓸 수 없다.

## 출처
- Autonomous AI Database Serverless 문서 「Create Users」의 「About User Passwords on Autonomous AI Database」 절이다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-create.html, 2026-12-28

## 핵심
1. 암호는 12~30자이고 대문자, 소문자, 숫자를 하나 이상 넣는다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-create.html#GUID-72DFAF2A-C4C3-4FAC-A75B-846CC6EDBA3F)
2. 일부 도움말 툴팁에는 한도가 60자로 나오지만 30자 이하로 한다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-create.html#GUID-72DFAF2A-C4C3-4FAC-A75B-846CC6EDBA3F)
3. 사용자 이름, 큰따옴표, 작은따옴표를 넣을 수 없고, 같은 사용자의 최근 네 개 암호나 24시간이 지나지 않은 암호를 다시 쓸 수 없다 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-create.html#GUID-72DFAF2A-C4C3-4FAC-A75B-846CC6EDBA3F)
4. 기본 프로필 값: FAILED_LOGIN_ATTEMPTS 10, PASSWORD_GRACE_TIME 30, PASSWORD_LIFE_TIME 360, PASSWORD_LOCK_TIME 1, PASSWORD_REUSE_MAX 4, PASSWORD_REUSE_TIME 1 (https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-create.html#GUID-72DFAF2A-C4C3-4FAC-A75B-846CC6EDBA3F)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
