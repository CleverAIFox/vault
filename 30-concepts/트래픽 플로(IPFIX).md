---
type: concept
created: 2026-12-28
area: ["operations", "security"]
subject: ["ccs/networks"]
tags: []
alt_labels: ["네트워크 플로우", "플로(IPFIX)", "Flow", "Traffic Flow", "network flow"]
en_label: "Traffic Flow (IPFIX)"
definition: "어떤 시간 구간 동안 네트워크의 관측 지점을 지나는 패킷이나 프레임의 집합으로, 한 플로에 속한 모든 패킷은 공통 속성들을 갖는다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「패킷이나 프레임의 집합」에 해당하는 노트가 없다(RFC 7011 Flow)."
derives_from: ["[[IPFIX 프로토콜 명세(RFC 7011)]]"]
---
# 트래픽 플로(IPFIX)

> 한 줄 요약: 한 관측 지점을 일정 시간 지나는, 공통 속성을 가진 패킷 집합.

## 정의
- 어떤 시간 구간 동안 네트워크의 관측 지점을 지나는 패킷이나 프레임의 집합으로, 한 플로에 속한 모든 패킷은 공통 속성들을 갖는다. [[IPFIX 프로토콜 명세(RFC 7011)]]의 「2. Terminology > Traffic Flow or Flow」 항목을 우리말로 옮겼다(https://www.rfc-editor.org/rfc/rfc7011#section-2).

## 헷갈리는 것·비교
- 그래프 이론의 네트워크 흐름(최대 흐름 문제)과 다르다. RFC 7011도 'flow'의 정의가 여럿이라 IPFIX 안에서의 정의라고 밝힌다.

## 관계
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「패킷이나 프레임의 집합」에 해당하는 노트가 없다(RFC 7011 Flow).

## 키워드 출처
- vault#36 교안 키워드 `network-flow`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
