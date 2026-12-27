---
type: source
created: 2026-12-26
area: [design, quality]
subject: [ccs/human-centered-computing]
tags: [company/microsoft]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://www.microsoft.com/en-us/research/uploads/prod/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf
creator: ["Saleema Amershi", "Dan Weld", "Mihaela Vorvoreanu", "Adam Fourney", "Besmira Nushi", "Penny Collisson", "Jina Suh", "Shamsi Iqbal", "Paul N. Bennett", "Kori Inkpen", "Jaime Teevan", "Ruth Kikin-Gil", "Eric Horvitz"]
claim: 150개 넘는 AI 설계 권고를 18개 지침으로 묶고 네 단계로 검증했다. 49명의 실무자가 20개 제품에서 785개 사례를 찾아 모든 제품 범주에서 지침이 쓰임을 보였고, 시스템이 얼마나 잘하는지 알리기(G2)와 왜 그렇게 했는지 알리기(G11)는 중요하지만 위반이 많았다.
checked: 2026-12-26
---
# 사람-AI 상호작용 지침(Amershi)

> 한 줄 요약: AI가 들어간 제품을 설계할 때 쓸 18개 지침을 모으고, 실무자 평가로 다듬은 Microsoft 연구다.

## 출처
- 저자: Saleema Amershi 외 12명(Microsoft. Dan Weld는 University of Washington, Microsoft Research 방문 연구원)
- 원제: Guidelines for Human-AI Interaction
- 실린 곳: CHI 2019(Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems), 1–13쪽. DOI 10.1145/3290605.3300233(Crossref로 확인).
- 읽은 곳: Microsoft Research가 올린 camera-ready PDF(ACM 저작권 표기와 DOI가 있다) 본문 1~8절과 표 1~4 전체(2026-12-26). 그림 1~3은 그림이라 수치를 읽지 못했다. 쪽은 이 PDF의 쪽이다(게재판 쪽과 다를 수 있다).

## 핵심
1. 18개 지침을 쓰는 시점으로 넷으로 나눈다(표 1, 3쪽). 처음(G1~G2), 상호작용 중(G3~G6), 틀렸을 때(G7~G11), 시간이 지나며(G12~G18).
2. 이 글에 가까운 지침:
   - G2 "Make clear how well the system can do what it can do." AI 시스템이 얼마나 자주 틀릴 수 있는지 사용자가 알게 한다.
   - G9 "Support efficient correction." AI가 틀렸을 때 고치거나 되돌리기 쉽게 한다.
   - G10 "Scope services when in doubt." 사용자의 목표가 불확실하면 되묻거나 서비스를 줄인다.
   - G11 "Make clear why the system did what it did." 왜 그렇게 했는지 설명을 볼 수 있게 한다.
3. 검증(5절, 7쪽): 49명이 20개 제품(10개 범주에서 2개씩)을 평가해 785개 사례를 냈다. 적용 313, 위반 277, 중립 89, 해당 없음 106. 모든 제품 범주에서 각 지침의 적용이나 위반이 적어도 하나 나왔다.
4. 중요하지만 덜 지켜진 지침으로 G2, G11, G17을 든다. G11은 위반 수가 가장 많은 편이었다("one of the highest number of violations"). 참여자들은 설명이 쓸모 있으리라 상상했지만 실제로 얻지 못했다(5절, 9쪽).
5. 1단계에서 "사람에게 넘기기(fallback to a human where appropriate)"와 "언제 사용자가 제어를 넘겨받을지 알리기"는 적용 사례가 적어 G10의 한 경우로 보고 따로 두지 않았다(4절, 5쪽).

## 절별 요약
- 1단계(3절): 업계 지침, 공개 기사, 학술 논문에서 168개 권고를 모아 친화도 분류로 35개 개념, 20개 지침으로 줄였다.
- 2단계(4절): 팀원 11명이 13개 제품으로 수정 휴리스틱 평가. 지침은 동사로 시작하는 3~10단어, 한 문장 설명, 접속사 없음으로 맞췄다. 18개가 됐다.
- 3단계(5절): 49명(1년 이상 HCI 경험, 휴리스틱 평가 경험) 사용자 연구. 모집은 "a large software company"의 HCI·디자인 메일 목록이고 외부 인턴 11명이 섞였다고 적는다. 헷갈린 쌍(G1·G2, G1·G11 등)을 고쳤다.
- 4단계(6절): 전문가 11명이 고친 문구를 비교. G15를 빼고 고친 판을 더 좋아했다.
- 한계(7절): 일반성과 전문성 사이의 절충이다. 반자율 자동차, 로봇 수술, 금융처럼 위험이 크거나 규제가 강한 영역은 따로 지침이 필요할 수 있다. 화면 없는 음성 비서 등에는 일부가 잘 맞지 않는다. 공정성과 윤리는 G5·G6 너머까지 다루지 못한다.

## 내 생각
- 근거는 지침이 "여러 제품에서 관찰되고 이해된다"는 것이지, 지침을 지키면 사용자 성과가 좋아진다는 실험이 아니다. 효과의 근거로 쓰지 않는다.
- G2(얼마나 자주 틀리는지 알리기)는 [[인지 강제 함수와 AI 과의존(Buçinca)]], [[AI 설명과 상호보완 팀 성능(Bansal)]]의 확신도 표시와 같은 쪽이고, G11(설명)은 Bansal에서 설명이 과의존을 늘린 결과와 긴장한다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]: 1-2절 AI 의견의 "확신 정도"는 G2, 판정 근거 표시는 G11에 해당한다. 원문은 이 지침들이 효과를 낸다는 실험은 하지 않았다.
