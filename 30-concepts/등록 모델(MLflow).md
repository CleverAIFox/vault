---
type: concept
created: 2026-12-29
area: ["operations", "configuration"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["registered model", "MLflow 등록 모델"]
en_label: "registered model"
definition: "Model Registry에 등록한 MLflow 모델로, 고유한 이름을 가지며 버전, 별칭, 태그와 그 밖의 메타데이터를 담는다."
no_broader: "정의의 상위어 「MLflow 모델」 노트가 없다. [[기계학습 모델]]은 수학적 구성물이라 MLflow가 기록한 모델 묶음과 같은 뜻이라는 자료가 없다."
related: ["[[실행(MLflow)]]"]
derives_from: ["[[MLflow Model Registry 문서(MLflow)]]"]
---
# 등록 모델(MLflow)

> 한 줄 요약: MLflow Model Registry에 이름을 붙여 올린 모델이다.

## 정의
- Model Registry에 등록한 MLflow 모델로, 고유한 이름을 가지며 버전, 별칭, 태그와 그 밖의 메타데이터를 담는다. [[MLflow Model Registry 문서(MLflow)]]의 「Concepts > Registered Model」 항목을 우리말로 옮겼다(https://mlflow.org/docs/latest/ml/model-registry/).

## 관계
- 상위 없음: 정의의 상위어 「MLflow 모델」 노트가 없다. [[기계학습 모델]]은 수학적 구성물이라 MLflow가 기록한 모델 묶음과 같은 뜻이라는 자료가 없다.
- 관련: [[실행(MLflow)]]. 자료: Model Registry 문서가 「Each registered model version is linked to the MLflow run, logged model or notebook that produced it」라고 적는다(기존 모델 버전 노트의 자료).
- 하위(부분): [[모델 버전(MLflow)]]. 자료: MLflow Model Registry 문서: 「A registered model has a unique name, contains versions, aliases, tags, and other metadata.」(https://mlflow.org/docs/latest/ml/model-registry/)
- 하위(부분): [[모델 별칭(MLflow)]]. 자료: MLflow Model Registry 문서: 「A registered model has a unique name, contains versions, aliases, tags, and other metadata.」 노트의 「상위 없음」도 전체가 될 「등록 모델」 노트가 없다고 적는다(https://mlflow.org/docs/latest/ml/model-registry/).
