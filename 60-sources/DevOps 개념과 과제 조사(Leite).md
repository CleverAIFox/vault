---
type: source
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/3359981
creator: ["Leonardo Leite", "Carla Rocha", "Fabio Kon", "Dejan Milojicic", "Paulo Meirelles"]
claim: Leite 외는 문헌 조사에서 DevOps를 새 소프트웨어 판의 지속적 전달을 자동화하면서 그 정확성과 신뢰성을 보장하려는, 조직 안의 협업적·다분야 노력으로 정의한다.
checked: 2026-12-27
---
# DevOps 개념과 과제 조사(Leite)

> 한 줄 요약: DevOps의 정의와 개념(사람, 전달, 실행 환경)을 문헌으로 정리한 ACM Computing Surveys 조사 논문.

## 출처
- Leite, Rocha, Kon, Milojicic, Meirelles. "A Survey of DevOps Concepts and Challenges". ACM Computing Surveys 52(6), Article 127, 1~35쪽, 2019-11. DOI 10.1145/3359981(Crossref로 확인).
- 읽은 곳(2026-12-27, 보조 에이전트가 읽고 보고): 저자 판 https://arxiv.org/abs/1909.05409 . 이 판에 ACM 서지와 DOI가 찍혀 있다. ACM 게재판과 글자 단위로 대조하지는 않았다.

## 핵심
1. 정의(1절): "DevOps is a collaborative and multidisciplinary effort within an organization to automate continuous delivery of new software versions, while guaranteeing their correctness and reliability." 가장 많이 인용된 정의들을 합친 것이라고 밝힌다. 초록의 문구는 조금 다르다("organizational effort to automate continuous delivery of new software updates").
2. 개념(5절): 사람(문화, 협업, 사일로 허물기), 전달(배포 파이프라인, 버전 관리, 시험 자동화, 지속적 통합, 구성 관리), 실행 환경(코드형 인프라, 컨테이너, 모니터링).
3. DevOps를 직무로 둘지, 팀을 기능 횡단으로 꾸릴지는 정하지 않고 열린 질문으로 남긴다(5.2절, 8.2절).

## 어디에 쓸까
- [[DevOps]]의 정의. 앞서 쓰던 AWS 소개 쪽을 대신한다(vault#181). 그 자료 노트는 사용자 승인으로 지웠다.
- [[CI·CD]]: 지속적 통합을 DevOps의 전달 개념으로 둔다.
