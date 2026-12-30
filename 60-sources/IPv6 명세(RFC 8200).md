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
url: https://www.rfc-editor.org/rfc/rfc8200.html
creator: ["S. Deering", "R. Hinden"]
claim: "RFC 8200(IPv6)은 Hop Limit을 패킷을 전달하는 노드마다 1씩 줄이고 0이면 버리는 8비트 필드로 정의하며, IPv6 노드가 최대 패킷 수명을 지키지 않아도 되므로 IPv4의 Time-to-Live를 Hop Limit으로 이름을 바꿨다고 적는다."
checked: 2026-12-30
---
# IPv6 명세(RFC 8200)

> 한 줄 요약: IPv6를 정한 인터넷 표준(STD 86)이다. IPv4의 Time to Live 자리에 전달 횟수를 세는 Hop Limit 필드를 둔다.

## 출처
- 서지: RFC 8200, Internet Protocol, Version 6 (IPv6) Specification, 2017년 7월. Internet Standard(STD 86). RFC 2460을 대체한다. RFC 9673이 갱신했고 대체한 문서는 없다(2026-12-30 rfc-editor.org 메타데이터). doi:10.17487/RFC8200
- 저자·기관: S. Deering, R. Hinden(Check Point Software)
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc8200.txt 의 3절 IPv6 Header Format의 Hop Limit 항목, 8.2절 Maximum Packet Lifetime(2026-12-30 읽음). RFC 9673(Hop-by-Hop 옵션 처리 절차)은 본문에서 Hop Limit을 찾아보기만 했고 언급이 없다(2026-12-30).
- 종류: 표준(IETF Internet Standard). 더 좋은 자료: 원자료다.

## 핵심
1. Hop Limit은 8비트 부호 없는 정수로, 패킷을 전달하는 노드마다 1씩 줄인다. 받을 때 0이었거나 줄여서 0이 되면 전달하지 않고 버린다. 목적지 노드는 Hop Limit이 0이어도 패킷을 버리지 말고 처리하는 것이 좋다(should, 3절).
2. IPv4와 달리 IPv6 노드는 최대 패킷 수명을 지키지 않아도 된다. 그래서 IPv4의 Time-to-Live 필드 이름을 Hop Limit으로 바꿨다(8.2절).
3. 실제로 패킷 수명 제한 요건을 지키는 IPv4 구현은 거의 없어 실무에서는 바뀐 것이 없다고 적는다. 인터넷 계층이 패킷 수명을 묶어 준다고 기대는 상위 프로토콜은 낡은 패킷을 스스로 찾아 버리는 장치를 갖춰야 한다고 권한다(8.2절).

## 어디에 쓸까
- 개념 [[TTL(IP)]]의 범위 주석: IPv6의 Hop Limit과의 차이.
