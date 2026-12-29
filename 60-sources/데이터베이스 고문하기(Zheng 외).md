---
type: source
created: 2026-12-29
area: [testing]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://www.usenix.org/system/files/conference/osdi14/osdi14-paper-zheng_mai.pdf
creator: ["Mai Zheng", "Joseph Tucek", "Dachuan Huang", "Feng Qin", "Mark Lillibridge", "Elizabeth S. Yang", "Bill W. Zhao", "Shashank Singh"]
claim: 흉내 낸 깨끗한 전원 장애를 넣어 널리 쓰는 데이터베이스 8개를 시험하니 8개 모두가 ACID를 어기는 잘못된 동작을 보였다.
checked: 2026-12-29
---
# 데이터베이스 고문하기(Zheng 외)

> 한 줄 요약: 전원이 깨끗이 끊기는 가장 쉬운 장애에서도 데이터베이스 8개가 모두 ACID를 어겼고, 가장 흔한 것은 지속성 위반이었음을 보인 논문이다.

## 출처
- 저자: Mai Zheng, Joseph Tucek, Dachuan Huang, Feng Qin, Mark Lillibridge, Elizabeth S. Yang, Bill W. Zhao, Shashank Singh(The Ohio State University, HP Labs).
- 원제: Torturing Databases for Fun and Profit.
- 판/날짜: OSDI '14, 2014-10, 449–464쪽.
- 읽은 곳: 위 URL의 USENIX 논문집 PDF. 초록, 1절, 5.2절 Result Summary(2026-12-29 읽음).
- 종류: 심사 받은 학회 논문. 더 좋은 자료: 원논문이다(발행처 USENIX의 공개 PDF).

## 핵심
1. 시험 틀은 ACID 보장을 건드리는 작업 부하, 흉내 낸 전원 장애를 통제해 넣는 기록·재생 장치, 장애를 넣을 곳의 순위 알고리즘, 근본 원인을 찾는 다층 추적기로 이루어진다(초록).
2. 오픈 소스 키·값 저장소부터 상용 OLTP 서버까지 데이터베이스 8개를 보니 8개 모두가 잘못 동작했다. 상용 데이터베이스에서는 데이터 손실을 되풀이해 일으킬 수 있었다(초록).
3. 깨끗한 전원 손실은 입출력 연산의 흐름이 끊기는 가장 이상적인 장애이며, 잘 짠 저장 소프트웨어라면 견뎌야 한다고 저자들은 본다(1절).
4. 특히 취약한 저수준 입출력 패턴 다섯을 찾아 장애 지점의 순위를 매기니, 같은 범위를 약 20배 빨리 찾았다(1절).
5. 데이터베이스·파일 시스템 조합 15개 가운데 12개가 넣은 전원 장애에서 적어도 한 종류의 ACID 위반을 겪었다(5.2절, 표 1).
6. 가장 흔한 실패는 지속성 위반으로, 8개 가운데 7개에서 나왔고 넣은 전원 장애의 0.05%에서 19.15%까지였다. 흔한 꼴은 장애 전에 커밋된 트랜잭션이 복구 뒤 없어진 것, 테이블 일부가 깨진 것, 다시 켠 뒤 데이터베이스에 연결하지 못하는 것이다(5.2절).

## 어디에 쓸까
- vault#239 실패 기록과 aind#182에서 「커밋했다는 응답도 장애 뒤에는 다시 확인해야 한다」는 근거.
