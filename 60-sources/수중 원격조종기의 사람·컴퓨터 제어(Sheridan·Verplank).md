---
type: source
created: 2026-12-30
area: ["design", "engineering"]
subject: ["ccs/human-centered-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: originator
url: https://ntrl.ntis.gov/NTRL/dashboard/searchResults/titleDetail/ADA057655.xhtml
creator: ["Thomas B. Sheridan", "William L. Verplank", "Massachusetts Institute of Technology"]
claim: "Sheridan·Verplank(1978)은 사람과 컴퓨터가 결정 단계 하나를 나누는 방식을, 사람이 모두 하는 수준 1부터 컴퓨터가 할지와 알릴지까지 정하는 수준 10까지의 「자동화 수준」 열 단계로 늘어놓는다."
checked: 2026-12-30
---
# 수중 원격조종기의 사람·컴퓨터 제어(Sheridan·Verplank)

> 한 줄 요약: 미 해군 연구청(ONR)의 위탁으로 MIT가 낸 1978년 기술 보고서로, 감독 제어(supervisory control)를 다루며 자동화 수준 열 단계(표 8.2)를 내놓은 보고서다. 이 표의 원전으로 널리 인용된다는 것은 이 보고서가 스스로 적은 것이 아니다(「확인 필요」).

## 출처
- 서지: Thomas B. Sheridan, William L. Verplank, Human and Computer Control of Undersea Teleoperators, Technical Report, 1977-03-15~1978-06-14, 1978-07-14(표지 1978-07-15). Massachusetts Institute of Technology(Cambridge, MA), Office of Naval Research Engineering Psychology Programs 계약 N00014-77-C-0256. DTIC/NTIS 등록 번호 AD-A057655. 배포 문구: Approved for public release; distribution unlimited.
- 읽은 곳: NTIS 국가기술보고서 도서관(NTRL)의 공식 기록 쪽 https://ntrl.ntis.gov/NTRL/dashboard/searchResults/titleDetail/ADA057655.xhtml 의 「Download PDF」로 받은 NTIS 복제본(스캔 PDF, 188쪽). 표지, 보고서 서식(DD 1473), 목차, 1.1절, 8.5절(8-14~8-19쪽)과 표 8.1, 8.2를 읽었다(2026-12-30). 나머지 장은 읽지 않았다.
- 열지 못한 곳: DTIC의 기록 쪽 https://apps.dtic.mil/sti/citations/ADA057655 와 PDF https://apps.dtic.mil/sti/pdfs/ADA057655.pdf 는 자동 접속에 403을 돌려주었다(2026-12-30). 있으나 열지 못함.
- 종류: 기술 보고서. 심사를 거친 논문이 아니라 개념을 처음 내놓은 사람의 글이라 originator로 둔다. 저자들 스스로 실험 보고서도 조사 보고서도 아닌, 앞날의 수중 과업과 원격조종기 활용 가능성을 넓게 살핀 글이라고 적는다(1.1절). 더 좋은 자료: 이 표를 고쳐 네 정보 처리 단계에 걸친 틀로 넓힌 Parasuraman, Sheridan, Wickens(2000, IEEE Transactions on Systems, Man, and Cybernetics A, 30(3))는 유료라 읽지 않았다. 같은 저자들의 NASA 학회 발표(Sheridan, Verplank, Brooks, 14th Annual Conference on Manual Control, 1978, NTRS 19790007441)는 받아 보았으나 자동화 수준 표가 없다.

## 핵심
1. 감독 제어의 정의: 센서, 구동기, 컴퓨터를 갖추고 짧은 기간과 제한된 조건에서 스스로 결정하고 제어할 수 있는 시스템을, 사람이 멀리서 지켜보며 때때로 직접 조작하거나 다시 프로그래밍하는 위계적 제어 방식이다. 시스템은 원격조종기일 수도, 항공기나 발전소일 수도 있다(1.1절).
2. 표 8.1은 사람과 컴퓨터의 결정 하나를 여섯 행동 요소로 나눈다: 요청한다(REQUESTS), 가져온다(GETS, 선택지), 고른다(SELECTS, 행동), 승인한다(APPROVES), 시작한다(STARTS), 알린다(TELLS)(8-16쪽).
3. 표 8.2는 사람과 컴퓨터가 협력하는 여러 방식을, 사람이 모두 하는 수준부터 컴퓨터가 모두 하는 수준까지 「자동화 수준」으로 차례 짓는다. 표 제목은 단일 기본 결정 단계에 대한 것이라고 적는다(8-15, 8-17쪽).
4. 열 수준(표 8.2, 8-17~8-19쪽): (1) 사람이 다 하고 실행만 컴퓨터에 넘긴다. (2) 컴퓨터가 선택지를 정해 돕는다. (3) 컴퓨터가 선택지를 정하고 하나를 제안하며, 사람은 따르지 않아도 된다. (4) 컴퓨터가 행동을 고르고, 사람은 그것을 할 수도 안 할 수도 있다. (5) 컴퓨터가 행동을 고르고 사람이 승인하면 실행한다. (6) 컴퓨터가 행동을 고르고 사람이 멈출 수 있게 넉넉한 시간을 두고 알린다. 사람이 승인하거나, 정한 시간 T가 지나도록 거부하지 않으면 실행한다. (7) 컴퓨터가 다 하고 무엇을 했는지 반드시 알린다. (8) 컴퓨터가 다 하고 사람이 명시적으로 물을 때만 알린다. (9) 컴퓨터가 다 하고 알려야 한다고 스스로 정할 때만 알린다. (10) 할지 말지도 컴퓨터가 정하고, 하면 알릴지도 컴퓨터가 정한다.
5. 표의 주: 다른 변형도 있다. 열 단계 모두에서 사람의 처음 요청이 필요 없거나 컴퓨터가 무시할 수 있고, 10단계는 알리는 방식에 여러 변형이 있다(8-19쪽).
6. 자동화를 늘리면 이득과 함께 위험도 생기며, 이 모형은 설계자나 운영 관리자가 사람과 컴퓨터를 어떻게 섞을지 정하는 데 도울 수 있다고 적는다(8-15쪽).

## 어디에 쓸까
- 개념 [[자동화 수준]]의 정의 근거.
- 사람 승인을 어느 수준에 두는지 말할 때의 원전 용어: 수준 5(승인하면 실행)와 수준 6(거부하지 않으면 실행)의 차이.
