---
type: source
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: [company/amazon]
dc_type: Text
access: public
basis: definition
source_kind: vendor
url: https://aws.amazon.com/what-is/mlops/
creator: ["Amazon Web Services"]
claim: MLOps는 머신러닝 작업 흐름과 배포를 자동화하고 단순하게 하는 실무 묶음으로, DevOps 원칙을 ML에 가져오되 데이터 수집, 모델 학습·검증, 지속적 감시와 재학습을 더한다.
checked: 2026-12-27
---
# MLOps란(AWS)

> 한 줄 요약: AWS의 「What is MLOps?」. MLOps를 ML 작업 흐름과 배포를 자동화하는 실무로 정의하고, DevOps에 데이터·학습·재학습을 더한 것으로 설명한다.

## 출처
- 저자·기관: Amazon Web Services, 「What is MLOps?」. 날짜 표시 없음.
- 읽은 곳: 쪽 전체(2026-12-27).

## 핵심
1. 정의(「What is MLOps?」): ML 작업 흐름과 배포를 자동화하고 단순하게 하는 실무 묶음. ML 개발(Dev)과 ML 시스템 배포·운영(Ops)을 잇는 문화이자 실무.
2. DevOps와의 관계(「What is the difference between MLOps and DevOps?」): DevOps 원칙을 ML에 가져온다. ML에는 데이터 수집, 모델 학습·검증·배포, 지속적 감시와 재학습이 더해진다.
3. 원칙: 버전 관리(학습 코드·모델 명세를 버전으로 남겨 재현과 되돌리기), 자동화(데이터·코드 변경이나 감시 사건이 계기), Continuous X(지속적 통합·전달·학습·감시), 모델 거버넌스(검토·승인, 공정성·편향 확인).
4. 성숙도: 0단계는 수동이고 감시가 없다. 1단계는 새 데이터로 운영 중 지속적 학습. 2단계는 시간·일 단위 재학습과 파이프라인 오케스트레이터·모델 레지스트리.

## 어디에 쓸까
- 회사 소개 쪽이라 개념 정의의 근거로 쓰지 않는다. 개념 노트의 정의는 [[MLOps 개요·정의·구조(Kreuzberger)]]로 바꿨다(vault#181). 이 노트를 뺄지는 사용자에게 묻는다.
- [[MLOps]], [[LLMOps]]
