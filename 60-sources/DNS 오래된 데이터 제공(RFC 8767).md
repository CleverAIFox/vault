---
type: source
created: 2026-12-30
area: ["operations"]
subject: ["ccs/networks"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc8767.html
creator: ["D. Lawrence", "W. Kumari", "P. Sood"]
claim: "RFC 8767은 RFC 1035의 TTL 정의를 고쳐, TTL에 7일(604,800초) 상한을 권하고 권한 있는 출처에서 새로 받지 못하면 만료된 레코드를 만료되지 않은 것처럼 쓸 수 있게 한다(serve-stale)."
checked: 2026-12-30
---
# DNS 오래된 데이터 제공(RFC 8767)

> 한 줄 요약: 권한 네임서버에 닿지 못할 때 재귀 리졸버가 만료된 DNS 데이터를 계속 내줄 수 있게(serve-stale) TTL 정의를 고친 IETF 표준이다.

## 출처
- 서지: RFC 8767, Serving Stale Data to Improve DNS Resiliency, Standards Track(Proposed Standard), 2020년 3월. RFC 1034, 1035, 2181을 갱신한다. 2026-12-30에 rfc-editor.org 메타데이터에서 대체·갱신한 문서가 없음을 확인했다.
- 저자·기관: D. Lawrence(Oracle), W. Kumari(Google), P. Sood(Google)
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc8767.txt 의 Abstract, 1절, 4절 Standards Action, 5절 머리(2026-12-30 읽음). 6절 이후는 읽지 않았다.
- 종류: 표준(IETF RFC). 더 좋은 자료: 원자료다.

## 핵심
1. 그동안 TTL은 레코드를 버려야 하기 전까지 쓸 수 있는 최대 초 수로 이해되어 왔다고 적는다(1절, RFC 1035와 RFC 2181 근거).
2. 4절이 RFC 1035 3.2.1절과 4.1.3절의 TTL 정의를 고친다: 32비트 부호 없는 초 수로, 자원 레코드를 캐시해도 되는(MAY) 기간이며 그 뒤에는 정보의 출처에 다시 물어야 한다(MUST). 0이면 진행 중인 거래에만 쓰고 캐시하지 않는다.
3. 값은 며칠에서 몇 주 정도로 상한을 두어야 하며(SHOULD), 권장 상한은 604,800초(7일)다. RFC 2181이 31비트로 허용하던 약 68년 대신 7일을 권하는 것은 주요 리졸버의 현재 관행을 반영한다(4절).
4. TTL이 끝났을 때 권한 있는 출처에서 새로 받지 못하면 레코드를 만료되지 않은 것처럼 써도 된다(MAY). 최상위 비트가 켜진 값을 0이 아니라 양수로 읽는 것은 RFC 2181에서 바뀐 점이다(4절).
5. 오래된 레코드로 답할 때 재귀 리졸버는 그 레코드의 TTL을 0보다 크게 두어야 하고, 권장값은 30초다(4절).

## 어디에 쓸까
- 개념 [[TTL(DNS)]]의 범위 주석: 고친 TTL 정의와 7일 상한.
