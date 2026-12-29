---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["MLflow run", "런(MLflow)", "MLflow 실행"]
en_label: "run"
definition: "MLflow Tracking에서 데이터 과학 코드 한 조각을 한 번 실행한 것(예: python train.py 한 번)이다. 실행마다 지표, 매개변수, 시작·종료 시각 같은 메타데이터와 아티팩트를 기록한다."
broader_partitive: ["[[실험(MLflow)]]"]
related: ["[[아티팩트(MLflow)]]", "[[모델 버전(MLflow)]]", "[[등록 모델(MLflow)]]"]
derives_from: ["[[MLflow Tracking 문서(MLflow)]]"]
---
# 실행(MLflow)

> 한 줄 요약: MLflow가 코드 한 번 실행을 기록하는 단위다.

## 정의
- MLflow Tracking에서 데이터 과학 코드 한 조각을 한 번 실행한 것(예: python train.py 한 번)이다. 실행마다 지표, 매개변수, 시작·종료 시각 같은 메타데이터와 아티팩트를 기록한다. [[MLflow Tracking 문서(MLflow)]]의 「Concepts > Runs」 항목을 우리말로 옮겼다(https://mlflow.org/docs/latest/ml/tracking/).

## 관계
- 상위(부분): [[실험(MLflow)]]. 자료: MLflow Tracking 문서 Experiments 절이 「An experiment groups together runs and models for a specific task」라고 적어 실행은 실험에 묶인다.
- 관련: [[아티팩트(MLflow)]]. 자료: MLflow Tracking 문서가 아티팩트를 실행이 기록하는 출력 파일로 정의한다(Runs 절).
- 관련: [[모델 버전(MLflow)]]. 자료: Model Registry 문서가 「Each registered model version is linked to the MLflow run, logged model or notebook that produced it」라고 적는다.
- 관련: [[등록 모델(MLflow)]]. 자료: Model Registry 문서가 「Each registered model version is linked to the MLflow run, logged model or notebook that produced it」라고 적는다(기존 모델 버전 노트의 자료).

## 키워드 출처
- vault#36 교안 키워드 `ml-run`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
- vault#36 교안 키워드 `mlflow-run`. 이 노트와 같은 개념이라 별명으로 더했다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
