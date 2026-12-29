---
type: concept
created: 2026-12-28
area: ["operations", "configuration"]
subject: ["ccs/software-and-its-engineering", "ccs/computing-methodologies"]
tags: []
alt_labels: ["모델 별칭", "model alias", "Model version alias"]
en_label: "model alias (MLflow)"
definition: "등록 모델의 특정 버전을 가리키는, 바꿀 수 있는 이름 붙은 참조다. 별칭을 붙이면 모델 URI나 모델 레지스트리 API에서 그 별칭으로 해당 모델 버전을 가리킬 수 있다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「이름 붙은 참조」 노트가 없다. MLflow 문서는 별칭을 'a mutable, named reference'라 할 뿐 식별자라 하지 않고, 전체가 될 「등록 모델」 노트도 없다."
prerequisites: ["[[모델 버전(MLflow)]]"]
derives_from: ["[[MLflow Model Registry 문서(MLflow)]]"]
---
# 모델 별칭(MLflow)

> 한 줄 요약: 등록 모델의 한 버전을 가리키는, 옮길 수 있는 이름.

## 정의
- 등록 모델의 특정 버전을 가리키는, 바꿀 수 있는 이름 붙은 참조다. 별칭을 붙이면 모델 URI나 모델 레지스트리 API에서 그 별칭으로 해당 모델 버전을 가리킬 수 있다. [[MLflow Model Registry 문서(MLflow)]]의 「Concepts > Model Alias」 항목을 우리말로 옮겼다(https://mlflow.org/docs/latest/ml/model-registry/).

## 관계
- 먼저 알 것: [[모델 버전(MLflow)]]. 정의 견줌: 정의가 별칭이 가리키는 대상을 등록 모델의 특정 버전으로 둔다.
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「이름 붙은 참조」 노트가 없다. MLflow 문서는 별칭을 'a mutable, named reference'라 할 뿐 식별자라 하지 않고, 전체가 될 「등록 모델」 노트도 없다.

## 키워드 출처
- vault#36 교안 키워드 `model-alias`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
