---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["MLflow artifact"]
en_label: "artifact (MLflow)"
definition: "MLflow 실행이 메타데이터와 함께 기록하는, 그 실행의 출력 파일(모델 가중치, 이미지 등)이다."
broader_generic: ["[[파일]]"]
related: ["[[실행(MLflow)]]", "[[가중치(기계학습)]]"]
derives_from: ["[[MLflow Tracking 문서(MLflow)]]"]
---
# 아티팩트(MLflow)

> 한 줄 요약: MLflow 실행이 남기는 출력 파일이다.

## 정의
- MLflow 실행이 메타데이터와 함께 기록하는, 그 실행의 출력 파일(모델 가중치, 이미지 등)이다. [[MLflow Tracking 문서(MLflow)]]의 「Concepts > Runs」 항목을 우리말로 옮겼다(https://mlflow.org/docs/latest/ml/tracking/).

## 헷갈리는 것·비교
- 일반 소프트웨어 빌드의 산출물(아티팩트)과 다르다. 이 노트는 MLflow 실행의 출력 파일만 다룬다.

## 관계
- 관련: [[실행(MLflow)]]. 자료: MLflow Tracking 문서가 아티팩트를 실행이 기록하는 출력 파일로 정의한다(Runs 절).
- 관련: [[가중치(기계학습)]]. 자료: 같은 문장이 아티팩트의 예로 model weights를 든다.
- 상위(종류): [[파일]]. 정의 견줌: 정의의 상위어가 실행의 「출력 파일」이다.

## 키워드 출처
- vault#36 교안 키워드 `ml-artifact`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
