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
url: https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html
creator: ["Oracle"]
claim: "Oracle Database는 길이가 0인 문자 값을 널로 다루지만, Oracle은 이 동작이 앞으로 바뀔 수 있으니 빈 문자열을 널과 같게 다루지 말라고 권한다."
checked: 2026-12-28
---
# Oracle SQL 널(Oracle)

> 한 줄 요약: Oracle Database는 길이가 0인 문자 값을 널로 다루지만, Oracle은 이 동작이 앞으로 바뀔 수 있으니 빈 문자열을 널과 같게 다루지 말라고 권한다.

## 출처
- Oracle AI Database 26 SQL Language Reference의 「Nulls」 절이다. 온라인판(날짜 표시 없음)
- 읽은 곳: https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html, 2026-12-28

## 핵심
1. 데이터베이스는 길이가 0인 문자 값을 널로 다룬다. 숫자 0을 나타내는 데 널을 쓰지 말라고 한다. 둘은 같지 않다 (https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html#GUID-B0BA4751-9D88-426A-84AD-BCDBD5584071)
2. 이 동작은 앞으로의 릴리스에서 계속되지 않을 수 있어 Oracle은 빈 문자열을 널과 같게 다루지 말라고 권한다 (https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html#GUID-B0BA4751-9D88-426A-84AD-BCDBD5584071)
3. 널을 검사할 때는 IS NULL과 IS NOT NULL만 쓴다. 다른 조건을 쓰고 결과가 널의 값에 달려 있으면 결과는 UNKNOWN이다. 다만 DECODE와 복합 키에서는 두 널을 같게 본다 (https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html#GUID-B0BA4751-9D88-426A-84AD-BCDBD5584071)
4. 널이 든 산술식은 늘 널이 되고, 연결 연산자를 뺀 모든 연산자는 널 피연산자를 받으면 널을 돌려준다 (https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html#GUID-B0BA4751-9D88-426A-84AD-BCDBD5584071)

## 주의
- 제품의 한도와 정책은 공급자가 바꿀 수 있다. 쓰기 전에 원문을 다시 확인한다.
- vault#225가 든 주소(…/oracle-database/23/sqlrf/Nulls.html)는 2026-12-28에 26판 주소로 넘겨졌다. 이 노트는 26판을 읽었다.

## 어디에 쓸까
- ptah ADR-0013(원본은 오라클, 백업은 허깅페이스)의 근거(vault#225, CleverAIFox/ptah#57).
