---
type: concept
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
alt_labels: [머신러닝 운영]
en_label: MLOps
definition: DevOps 원칙을 머신러닝에 가져와, 데이터·모델의 버전 관리와 학습·검증·배포·감시·재학습을 자동화하는 운영 실무.
scope_note: LLM만의 운영은 LLMOps로 따로 부른다.
broader_generic: []
broader_partitive: []
broader_instantial: []
related: ["[[DevOps]]", "[[CI·CD]]"]
prerequisites: ["[[DevOps]]"]
derives_from: ["[[MLOps란(AWS)]]"]
---
# MLOps

> 한 줄 요약: 코드만이 아니라 데이터와 모델까지 버전을 남기고, 학습과 재학습까지 자동으로 돌리는 운영이다.

## 정의
- AWS는 MLOps를 ML 작업 흐름과 배포를 자동화하고 단순하게 하는 실무 묶음으로 정의하고, DevOps 원칙을 ML에 가져온 것이라 한다([[MLOps란(AWS)]]).
- DevOps에 더해지는 것: 데이터 수집, 모델 학습·검증, 지속적 감시와 재학습. 원칙은 버전 관리, 자동화, Continuous X(통합·전달·학습·감시), 모델 거버넌스다([[MLOps란(AWS)]]).

## 예시
이 분류는 이 노트의 것이다.
- maat: LoRA 추가 학습 계획(maat ADR-0011)과, 학습 데이터·시험 구간을 날짜로 나눠 기록하는 것이 MLOps 쪽이다. 아직 만들지 않았다.

## 헷갈리는 것·비교
- MLOps와 DevOps: AWS는 MLOps를 DevOps의 종류라고 하지 않고 「DevOps 원칙을 ML에 가져온 것」이라 한다. 그래서 이 노트는 DevOps를 상위 개념이 아니라 관련 개념으로 둔다.

## 관련
- [[DevOps]], [[LLMOps]], [[CI·CD]]
