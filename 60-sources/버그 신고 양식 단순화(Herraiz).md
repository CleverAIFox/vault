---
type: source
created: 2026-12-27
area: [management, process]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: restricted
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/1370750.1370786
creator: ["Israel Herraiz", "Daniel M. German", "Jesús M. González-Barahona", "Gregorio Robles"]
claim: Eclipse 버그의 닫히기까지 걸린 시간으로 보면 심각도 7단계와 우선순위 5단계는 각각 세 묶음밖에 되지 않으며, 저자들은 두 칸을 각각 3단계로 줄이자고 권한다.
checked: 2026-12-27
---
# 버그 신고 양식 단순화(Herraiz)

> 한 줄 요약: Eclipse 버그 신고 양식의 심각도·우선순위 등급이 실제로는 세 묶음씩만 구별된다는 MSR 2008 도전 과제 보고. 등급을 줄이자고 권한다.

## 출처
- 저자: Israel Herraiz, Daniel M. German, Jesús M. González-Barahona, Gregorio Robles
- 실린 곳: MSR 2008(도전 과제 보고), 145~148쪽. DOI 10.1145/1370750.1370786. ACM 저작권이라 요약만 적는다.
- 읽은 곳: 설계 대화에서 PDF 본문 전체를 읽음(그림은 읽지 않음). 이 노트는 그 대화가 #164에 남긴 정리(2026-12-27)로 썼다.

## 핵심
1. 자료: Eclipse Bugzilla의 닫힌 버그 전부. 심각도는 신고자가, 우선순위는 개발자가 붙인 값이다. 버그 수는 본문에 없다.
2. 방법: 등급마다 신고부터 닫힐 때까지의 평균 시간을 일원 분산 분석과 LSD 사후 검정으로 견줬다.
3. 심각도 7단계는 세 묶음이다: 중요(blocker, critical, major), 중요하지 않음(normal, trivial, minor), 기능 요청(enhancement).
4. 우선순위 5단계도 세 묶음이다: P1과 P3, P2와 P5, P4. 번호 순서와 맞지 않고, P3이 P1·P2보다 빨리 닫혔다.
5. 버그를 가장 많이 닫은 개발자 넷 가운데 다섯 단계를 다 쓴 사람은 한 명뿐이다.
6. 권고: 심각도와 우선순위를 각각 3단계로 줄인다. 우선순위는 높음·중간·낮음.
7. 한계(저자): 자료가 대칭이 아니고 묶음마다 분산이 다르다(로그로 바꿔도 묶음은 같았다). 프로젝트 하나만 봤다.

## 어디에 쓸까
- CleverAIFox/aind#113(라벨 「급함」 하나만 두고 등급을 늘리지 않는다). 이 논문은 「등급이 적을수록 낫다」의 근거이고, 「하나가 낫다」의 근거는 아니다.
- [[이슈 우선순위 정의(Google Issue Tracker)]], [[이슈 분류와 우선순위 라벨(Kubernetes)]]
- #164
