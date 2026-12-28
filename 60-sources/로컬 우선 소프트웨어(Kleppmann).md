---
type: source
created: 2026-12-28
area: [architecture]
subject: [ccs/software-and-its-engineering, ccs/human-centered-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/3359591.3359737
creator: ["Martin Kleppmann", "Adam Wiggins", "Peter van Hardenberg", "Mark McGranaghan"]
claim: 로컬 우선 소프트웨어는 데이터의 주 사본을 사용자 기기에 두고 서버는 보조 사본만 두며, 그래서 네트워크 없이도 언제나 읽고 쓸 수 있다. 여러 기기·여러 사람의 동기화에는 CRDT를 기반 기술로 제안하고, 혼자 쓰는 앱은 보통의 자료 구조로 상태를 둔다고 적는다.
checked: 2026-12-28
---
# 로컬 우선 소프트웨어(Kleppmann)

> 한 줄 요약: 데이터의 주 사본을 자기 기기에 두는 「로컬 우선」의 일곱 이상을 제안하고, CRDT로 협업과 소유를 함께 얻는 방법을 시험한 Onward! 2019 논문.

## 출처
- Kleppmann, Wiggins, van Hardenberg, McGranaghan. "Local-First Software: You Own Your Data, in spite of the Cloud". Onward! '19(ACM SIGPLAN), 154~178쪽(25쪽), 2019-10. DOI 10.1145/3359591.3359737.
- 읽은 곳(2026-12-28): 저자 판 PDF https://martin.kleppmann.com/papers/local-first.pdf . 이 판에 ACM 서지와 DOI가 찍혀 있다. ACM 게재판(dl.acm.org)은 403이라 대조하지 못했다.

## 핵심
1. 2절 머리: 클라우드 앱은 서버의 데이터를 주 사본으로, 클라이언트의 것을 캐시로 본다. 로컬 우선은 이 역할을 바꿔 기기의 사본을 주 사본으로 두고, 서버는 여러 기기에서 쓰도록 돕는 보조 사본을 둔다.
2. 대상 범위(각주 3): 문서·파일을 만드는 앱과 개인 데이터 저장소(메모, 일정, 할 일, 비밀번호 관리자)다. 은행, 전자상거래, 소셜 네트워크처럼 중앙 시스템이 잘 맞는 서비스는 다루지 않는다.
3. 2.3절 「The Network Is Optional」: 주 사본이 기기의 파일 시스템에 있으므로 오프라인에서도 언제든 읽고 쓰고, 나중에 네트워크가 있을 때 다른 기기와 동기화한다.
4. 3절: SQLite, Core Data, 그냥 파일 같은 지속 계층에 먼저 저장하는 두꺼운 클라이언트 앱이 로컬 우선 이상에 가깝다고 본다.
5. 4.1절 「CRDTs as a Foundational Technology」: 혼자 쓰는 앱은 상태를 모델 객체, 해시 맵, 리스트 같은 보통의 자료 구조로 메모리에 둔다. 여러 사람이 함께 쓰는 앱이면 그 자료 구조를 CRDT로 바꿀 수 있다. 논문의 중심은 CRDT로 하는 여러 기기·여러 사람의 동기화다.

## 어디에 쓸까
- ptah ADR-0009의 근거: 데이터의 주 사본을 맥 안에 두고 네트워크 없이 읽고 쓴다(2.3절). ptah는 CRDT·동기화 부분은 쓰지 않는다(CleverAIFox/ptah#40, vault#185).
- 함께 볼 것: [[SQLite 쓰임새(SQLite 공식 문서)]].
