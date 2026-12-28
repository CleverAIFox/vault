---
type: source
created: 2026-12-28
area: ["security"]
subject: ["ccs/security-and-privacy"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
creator: ["OWASP"]
claim: "OWASP가 SQL 주입 방어 수단으로 매개변수화 질의를 첫째로 권하는 치트 시트다."
checked: 2026-12-28
---
# SQL 주입 방지 치트 시트(OWASP)

> 한 줄 요약: OWASP가 SQL 주입 방어 수단으로 매개변수화 질의를 첫째로 권하는 치트 시트다.

## 출처
- OWASP Cheat Sheet Series(2026-12-28 열람)
- 읽은 곳: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Parameterized Queries(https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html#parameterized-queries): SQL 구조를 데이터 값과 따로 정의하고, 그 값을 데이터베이스 API로 바인딩하는 SQL 주입 방어 방법이다. 준비하기 전에 믿을 수 없는 값을 질의에 이어 붙이면 이 보호가 무너진다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[매개변수화 질의]]
