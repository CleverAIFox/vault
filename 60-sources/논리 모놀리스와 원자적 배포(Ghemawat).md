---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering, ccs/computer-systems-organization]
tags: [company/google]
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/3593856.3595909
creator: ["Sanjay Ghemawat", "Robert Grandl", "Srdjan Petrovic", "Michael Whittaker", "Parveen Patel", "Ivan Posva", "Amin Vahdat"]
claim: 마이크로서비스는 논리 경계(코드를 어떻게 쓰나)와 물리 경계(어떻게 배포하나)를 섞는다. 논리 구성 요소로 나눈 모놀리스로 쓰고, 배치는 실행 환경에 맡기고, 원자적으로 배포하자는 제안이다. 시제품은 지연을 최대 15배, 비용을 최대 9배 줄였다고 보고한다.
checked: 2026-12-26
---
# 논리 모놀리스와 원자적 배포(Ghemawat)

> 한 줄 요약: Google 연구진이 코드 경계와 배포 경계를 떼자고 제안한 워크숍 논문이다. 구성 요소로 나눈 한 바이너리로 쓰고, 어디서 몇 개로 돌릴지는 실행 환경이 정한다.

## 출처
- 저자·기관: Sanjay Ghemawat, Robert Grandl, Srdjan Petrovic, Michael Whittaker, Parveen Patel, Ivan Posva, Amin Vahdat(Google)
- 실린 곳: Proceedings of the 19th Workshop on Hot Topics in Operating Systems(HotOS '23), 2023-06-22~24, 110~117쪽. DOI 10.1145/3593856.3595909. Crossref로 확인했고, 게재판 사용 허락은 CC BY 4.0으로 등록되어 있다.
- 읽은 곳: 공저자 Robert Grandl의 위스콘신 대학 누리집 https://pages.cs.wisc.edu/~rgrandl/papers/ms.pdf (2026-12-26). 쪽머리에 HotOS '23 표기와 ACM 저작권 문구가 있는 게재 형식 PDF다. ACM 누리집(dl.acm.org)은 자동 접속이 막혀(403) 게재판과 한 줄씩 대조하지는 못했다. 아래 쪽 번호는 이 PDF의 쪽을 게재판 110~117쪽에 차례로 맞춘 것이다.
- 읽은 범위: 본문 1~9절 전체. 참고문헌은 훑기만 했다.
- 성격: 워크숍 논문이다. 새 방향을 제안하는 짧은 글이고, 평가는 응용 하나에 대한 시제품 측정뿐이다.

## 핵심
1. 진단: "microservices conflate logical boundaries (how code is written) with physical boundaries (how code is deployed)."(초록, 110쪽) 사내 조사에서 개발자들은 성능, 장애 격리, 추상 경계, 유연한 배포 때문에 바이너리를 나눈다고 답했다. 그러나 나누면 C1 성능 저하, C2 정확성 저하(여러 판의 상호작용), C3 관리 부담, C4 API 굳음, C5 개발 지연이 생긴다고 든다(1절, 110쪽).
2. 제안 셋: "(1) Write monolithic applications that are modularized into logically distinct components. (2) Leverage a runtime to dynamically and automatically assign logical components to physical processes based on execution characteristics. (3) Deploy applications atomically, preventing different versions of an application from interacting."(1절, 111쪽)
3. 평가(6.1절, 114~115쪽): 마이크로서비스 11개짜리 웹 응용을 Go로 옮긴 기준판과 시제품을 초당 10,000 요청으로 비교했다. 구성 요소를 한데 두지 않았을 때 평균 코어 수 28 대 78, 중앙 지연 2.66ms 대 5.47ms였다(표 2). 11개 구성 요소를 한 OS 프로세스에 모두 두면 코어 9개, 중앙 지연 0.38ms였다. 이득은 대부분 판이 같다는 전제를 쓴 직렬화 형식과 TCP 위에 바로 올린 전송 규약에서 왔다고 적는다.

## 절별 요약
- 2절(111쪽): 구성 요소는 업무 논리에 따른 논리 경계이고, 실행 환경은 성능에 따른 물리 경계를 맡는다. 경계를 원자적으로 바꿀 수 있어 C4를 푼다고 적는다.
- 6절(114쪽): 시제품은 Go로 썼고 GKE 배포기를 포함하며 github.com/ServiceWeaver에 공개했다.
- 8.1절(115쪽): 팀 하나가 감당할 수 없을 만큼 크거나 조직 사정으로 출시 주기가 달라야 하면 여러 바이너리가 필요할 수 있다고 인정한다. 이 논문은 그 경우를 다루지 않는다.
- 8.3절(115쪽): 분산 시스템의 근본 문제는 풀지 않는다. 구성 요소는 여전히 실패하거나 느릴 수 있다.
- 8.4절(115쪽): 한 바이너리로 쓰고 마이크로서비스가 정말 필요한지는 나중에 정하라고 권한다.

## 내 생각
- 초록과 결론의 "최대 15배, 최대 9배"는 표 2가 아니라 한 프로세스에 모두 둔 경우(중앙 지연 5.47→0.38ms, 코어 78→9)와 맞는다. 구성 요소를 나눠 둔 같은 조건 비교(표 2)에서는 코어 약 2.8배, 지연 약 2배다. 인용할 때 어느 조건인지 함께 적는다.
- 응용 하나, 부하 조건 하나로 잰 결과다. 저자들이 만든 도구를 저자들이 평가했다.

## 어디에 쓸까
- 이미 기대는 곳: maat ADR-0015(아키텍처). ADR은 원문을 열지 못해 근거로 쓰지 않았다고 적었고, 이 노트는 그 뒤에 썼다. 근거로 쓸지는 maat가 정한다. 노트 링크 요청은 CleverAIFox/maat#82(2026-12-27 조사).
