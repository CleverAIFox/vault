---
type: concept
created: 2026-12-28
area: ["operations", "configuration"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["Model Version", "registered model version"]
en_label: "model version"
definition: "MLflow Model Registry에 등록된 모델이 하나 이상 가질 수 있는 판으로, 새 모델은 버전 1로 들어가고 같은 이름으로 새 모델을 등록할 때마다 버전 번호가 올라간다."
broader_partitive: ["[[등록 모델(MLflow)]]"]
related: ["[[실행(MLflow)]]"]
derives_from: ["[[MLflow Model Registry 문서(MLflow)]]"]
---
# 모델 버전(MLflow)

> 한 줄 요약: MLflow Model Registry에서 등록 모델의 번호 붙은 판이다.

## 정의
- MLflow Model Registry에 등록된 모델이 하나 이상 가질 수 있는 판으로, 새 모델은 버전 1로 들어가고 같은 이름으로 새 모델을 등록할 때마다 버전 번호가 올라간다. [[MLflow Model Registry 문서(MLflow)]]의 「Concepts > Model Version」 항목을 우리말로 옮겼다(https://mlflow.org/docs/latest/ml/model-registry/).

## 관계
- 관련: [[실행(MLflow)]]. 자료: Model Registry 문서가 「Each registered model version is linked to the MLflow run, logged model or notebook that produced it」라고 적는다.
- 이것을 먼저 알아야 하는 것: [[모델 별칭(MLflow)]]. 정의 견줌: 정의가 별칭이 가리키는 대상을 등록 모델의 특정 버전으로 둔다.
- 상위(부분): [[등록 모델(MLflow)]]. 자료: MLflow Model Registry 문서: 「A registered model has a unique name, contains versions, aliases, tags, and other metadata.」(https://mlflow.org/docs/latest/ml/model-registry/)

## 키워드 출처
- vault#36 교안 키워드 `model-version`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
