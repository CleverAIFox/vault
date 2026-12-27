---
type: source
created: 2026-12-26
area: [maintenance, practice]
subject: [ccs/software-and-its-engineering]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://abseil.io/resources/swe-book/html/ch10.html
creator: ["Tom Manshreck"]
claim: 문서는 소유자가 없으면 낡으므로 소유자를 정하고, 마지막으로 검토한 날짜(신선도 날짜)를 문서에 적어 오래 손대지 않으면 알림이 가게 한다.
checked: 2026-12-26
---
# 문서 소유자와 신선도 날짜(Manshreck)

> 한 줄 요약: Google은 문서에 소유자와 마지막 검토 날짜를 적고, 오래 검토하지 않은 문서는 소유자에게 알린다.

## 출처
- 저자: Tom Manshreck. 편집 Riona MacNamara
- 원제: Documentation (Software Engineering at Google 10장)
- 연도: 읽은 페이지에 판 연도가 없다. 확인 필요다. 본문 예시의 검토 날짜는 2019-02-27이다.
- 확인 범위: 2026-12-26에 웹판 본문 전체(약 5만 4천 자)를 읽었다.

## 핵심
1. 문서도 코드처럼 소유자가 있어야 한다. 소유자가 없는 문서는 낡고 고치기 어려워진다.
2. 낡은 문서는 지우거나 낡았다고 표시하고, 새 정보가 있는 곳을 알린다. 소유자가 없는 문서라도 "더는 안 된다"는 메모가 아무 말 없이 둔 것보다 낫다.
3. Google은 문서에 "신선도 날짜(freshness dates)"를 붙인다. 마지막 검토 날짜를 적고, 예를 들어 석 달 동안 손대지 않으면 메타데이터가 알림 메일을 보낸다.

## 절별 요약
- 위키 시절: 소유자가 없어 많은 문서가 낡았다. GooWiki를 없앨 때 문서의 약 90%가 지난 몇 달 동안 조회나 수정이 없었다(각주 3).
- 소스 관리로 옮김: 문서에 소유자, 소스 트리 안의 정본 위치, 버그 처리 절차가 생기면서 문서가 크게 나아졌다고 쓴다. 나아진 정도를 잰 수치는 없다.
- 신선도 날짜 형식: 문서 머리에 `freshness: { owner: ... reviewed: '2019-02-27' }` 같은 메타데이터를 둔다.
- 효과: 소유자는 날짜를 최신으로 유지할 동기가 생기고, 문서가 소스 관리 아래 있으면 날짜를 바꾸는 데도 코드 리뷰가 필요하다. 문서를 가끔 다시 보게 하는 값싼 수단이라고 한다. "Last reviewed by..." 같은 소유자 표기를 넣으니 더 많이 썼다고 하나 수치는 없다.
- 좋은 문서의 조건 가운데 하나로 정확도·신선도를 재는 것을 들지만, 도구가 아직 따라오지 못했다고 적는다.

## 내 생각
- 실천 보고이고 통제된 실험은 아니다. "나아졌다", "더 많이 썼다"는 Google 내부 경험담이다.
- vault의 자료 노트 `checked` 필드도 같은 생각이다. 다만 vault에는 검토 기한이 지나면 알리는 장치가 없다.

## 어디에 쓸까
- [[지식의 낡음]]
