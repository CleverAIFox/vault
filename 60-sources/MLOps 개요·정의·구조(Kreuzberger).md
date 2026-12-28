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
url: https://doi.org/10.1109/ACCESS.2023.3262138
creator: ["Dominik Kreuzberger", "Niklas Kühl", "Sebastian Hirschl"]
claim: Kreuzberger 외는 문헌 검토, 도구 검토, 전문가 인터뷰로 MLOps를 ML 제품의 개념화부터 감시까지를 다루는 패러다임이자 ML, 소프트웨어 공학(특히 DevOps), 데이터 공학을 잇는 공학 실무로 정의한다.
checked: 2026-12-27
---
# MLOps 개요·정의·구조(Kreuzberger)

> 한 줄 요약: MLOps의 원칙, 구성 요소, 역할, 구조를 문헌·도구·인터뷰로 정리하고 정의를 낸 IEEE Access 논문.

## 출처
- Kreuzberger, Kühl, Hirschl. "Machine Learning Operations (MLOps): Overview, Definition, and Architecture". IEEE Access 11, 31866~31879쪽, 2023. DOI 10.1109/ACCESS.2023.3262138(Crossref로 확인). CC BY-NC-ND 4.0.
- 읽은 곳(2026-12-27, 보조 에이전트가 읽고 보고): arXiv 2205.02302 최신판. IEEE Xplore 쪽은 받지 못해, 게재판과 문구가 같은지는 확인 필요.

## 핵심
1. 정의(6절): MLOps는 ML 제품의 끝에서 끝까지의 개념화, 구현, 감시, 배포, 확장에 관한 모범 실무·개념·개발 문화를 아우르는 패러다임이다. 무엇보다 ML, 소프트웨어 공학(특히 DevOps), 데이터 공학 세 분야를 쓰는 공학 실무이고, 개발과 운영의 틈을 메워 ML 시스템을 운영에 올리는 것이 목적이다.
2. 원칙: CI/CD 자동화, 작업 흐름 조율, 재현성, 데이터·모델·코드의 버전 관리, 협업, 지속적 학습·평가, ML 메타데이터 추적과 로깅, 지속적 감시, 피드백 고리.
3. 방법(3절): 문헌 검토(1,864편에서 27편), 도구 검토(11개), 반구조화 전문가 인터뷰 8명(2021년 6~8월). 문헌 검토 절은 비동료심사 문헌도 찾았다고 쓴 뒤 "All 27 of these articles were peer-reviewed"라고 쓴다.

## 어디에 쓸까
- [[MLOps]]의 정의와 원칙. 앞서 쓰던 AWS 소개 쪽을 대신한다(vault#181). 그 자료 노트는 사용자 승인으로 지웠다.
