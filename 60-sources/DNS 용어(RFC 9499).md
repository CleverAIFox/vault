---
type: source
created: 2026-12-30
area: ["operations"]
subject: ["ccs/networks"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: standard
url: https://www.rfc-editor.org/rfc/rfc9499.html
creator: ["P. Hoffman", "K. Fujiwara"]
claim: "DNS 용어(RFC 9499)는 DNS에서 쓰는 낱말의 뜻을 모아 정하며, TTL을 자원 레코드의 최대 생존 시간, 곧 출처에 다시 묻기 전에 캐시해도 되는 시간으로 정의한다."
checked: 2026-12-30
---
# DNS 용어(RFC 9499)

> 한 줄 요약: DNS 용어를 한곳에 모아 정한 IETF 최선 실무(BCP 219) 문서다. TTL, 자원 레코드, RRset 같은 낱말의 뜻을 앞선 RFC의 문장과 함께 싣는다.

## 출처
- 서지: RFC 9499, DNS Terminology, BCP 219, 2024년 3월. RFC 8499를 대체하고 RFC 2308을 갱신한다. doi:10.17487/RFC9499
- 저자·기관: P. Hoffman(ICANN), K. Fujiwara(JPRS)
- 읽은 곳: https://www.rfc-editor.org/rfc/rfc9499.txt 의 5절 Resource Records의 TTL 항목과 그 앞뒤(2026-12-30 읽음). rfc-editor.org 메타데이터에서 대체·갱신한 문서가 없음을 확인했다(2026-12-30).
- 종류: 표준(IETF BCP). 더 좋은 자료: TTL의 원래 정의는 RFC 1035(3.2.1절, 4.1.3절)와 RFC 2181(8절)에 있고, 이 문서가 두 문장을 그대로 인용해 함께 싣는다. 뒤에 나온 [[DNS 오래된 데이터 제공(RFC 8767)]]이 RFC 1035의 TTL 정의를 고쳤으나 이 문서는 그 고친 문장을 싣지 않는다.

## 핵심
1. TTL은 자원 레코드의 최대 생존 시간이다. 값은 0에서 2^31 - 1 사이의 부호 없는 수이고, 32비트 필드의 아래 31비트에 적는다(RFC 2181 8절 인용). RFC 1035가 부호 있는 정수라고 잘못 적은 것을 RFC 2181이 고쳤다고 적는다.
2. TTL은 자원 레코드를 정보의 출처에 다시 묻기 전에 캐시해도 되는 시간 간격이다(RFC 1035 3.2.1절 인용). 4.1.3절은 지워야 하기 전까지 캐시해도 되는 시간(초)이라고 적는다.
3. 자원 레코드마다 정의되지만 한 RRset 안의 레코드는 TTL이 같아야 한다(RFC 2181 5.2절).
4. 「최대」인 까닭: 캐시 운영자가 운영 목적(예: 일정 값을 넘는 TTL을 허용하지 않는 정책)으로 줄일 수 있다. 어떤 서버는 짧은 TTL을 무시하기도 하나 RFC 1035의 권고에 어긋난다. TTL이 끝나기 전에 캐시에서 RRset을 지울 수 있고, 그러면 TTL 값은 알 수 없게 된다.
5. 영역(zone)의 기본 TTL 개념도 있다. 서버 설정이나 영역 파일의 $TTL 지시자(RFC 2308에서 더함)로 정한다.

## 어디에 쓸까
- 개념 [[TTL(DNS)]]의 정의 근거.
