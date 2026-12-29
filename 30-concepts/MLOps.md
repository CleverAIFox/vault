---
type: concept
created: 2026-12-27
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["머신러닝 운영"]
en_label: "MLOps"
definition: "ML 제품을 운영에 올리려고 ML, 소프트웨어 공학(특히 DevOps), 데이터 공학을 함께 쓰는 공학 실무. 데이터·모델·코드의 버전 관리, CI/CD 자동화, 지속적 학습·평가·감시를 원칙으로 둔다."
scope_note: "LLM만의 운영은 LLMOps로 따로 부른다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「공학 실무」 노트가 없다. ML·소프트웨어 공학·데이터 공학을 함께 쓴다는 말은 그 종류라는 뜻이 아니다."
prerequisites: ["[[DevOps]]"]
related: ["[[CI·CD]]", "[[모델 스테이지(MLflow)]]"]
derives_from: ["[[MLOps 개요·정의·구조(Kreuzberger)]]"]
---
# MLOps

> 한 줄 요약: 코드만이 아니라 데이터와 모델까지 버전을 남기고, 학습과 재학습까지 자동으로 돌리는 운영이다.

## 정의
- Kreuzberger 외(IEEE Access 2023)는 문헌 검토, 도구 검토, 전문가 인터뷰로 MLOps를 ML 제품의 개념화부터 감시·확장까지를 다루는 패러다임이자, ML·소프트웨어 공학(특히 DevOps)·데이터 공학을 쓰는 공학 실무로 정의한다([[MLOps 개요·정의·구조(Kreuzberger)]]).
- 원칙: CI/CD 자동화, 작업 흐름 조율, 재현성, 데이터·모델·코드의 버전 관리, 협업, 지속적 학습·평가, 메타데이터 추적, 지속적 감시, 피드백 고리([[MLOps 개요·정의·구조(Kreuzberger)]]).

## 예시
이 분류는 이 노트의 것이다.
- maat: LoRA 추가 학습 계획(maat ADR-0011)과, 학습 데이터·시험 구간을 날짜로 나눠 기록하는 것이 MLOps 쪽이다. 아직 만들지 않았다.

## 헷갈리는 것·비교
- MLOps와 DevOps: Kreuzberger 외는 MLOps를 DevOps의 종류라 하지 않고, DevOps를 포함한 소프트웨어 공학을 ML·데이터 공학과 함께 쓰는 실무라 한다. 그래서 이 노트는 DevOps를 상위 개념이 아니라 관련 개념으로 둔다.

## 관계
- 먼저 알 것: [[DevOps]]. 자료: MLOps를 소프트웨어 공학(특히 DevOps)을 함께 쓰는 실무로 정의한다(기존 관계)
- 하위(종류): [[LLMOps]]. 자료: LLMOps를 「MLOps의 한 종류」로 정의한다(기존 관계)
- 관련: [[CI·CD]]. 자료: MLOps 정의가 CI/CD 자동화를 원칙으로 둔다(기존 관계)
- 관련: [[모델 스테이지(MLflow)]]. 자료: 같은 쪽이 폐기 까닭을 'the inflexibility of model stages for expressing MLOps workflows'로 적는다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「공학 실무」 노트가 없다. ML·소프트웨어 공학·데이터 공학을 함께 쓴다는 말은 그 종류라는 뜻이 아니다.

## 관련
- [[DevOps]], [[LLMOps]], [[CI·CD]]

## 키워드 출처
- vault#36 교안 키워드 `mlops`. 이 노트와 같은 개념이라 별명으로 더했다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
