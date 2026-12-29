---
type: source
created: 2026-12-28
area: ["configuration", "operations"]
subject: ["ccs/computing-methodologies", "ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://mlflow.org/docs/latest/ml/model-registry/
creator: ["MLflow Project"]
claim: "MLflow Model Registry는 등록 모델의 버전, 별칭, 태그로 모델 수명 주기를 관리한다."
checked: 2026-12-28
---
# MLflow Model Registry 문서(MLflow)

> 한 줄 요약: MLflow Model Registry는 등록 모델의 버전, 별칭, 태그로 모델 수명 주기를 관리한다.

## 출처
- MLflow 3 문서 latest(2026-12-28 접속)
- 읽은 곳: https://mlflow.org/docs/latest/ml/model-registry/ (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Concepts > Model Version(https://mlflow.org/docs/latest/ml/model-registry/): MLflow Model Registry에 등록된 모델이 하나 이상 가질 수 있는 판으로, 새 모델은 버전 1로 들어가고 같은 이름으로 새 모델을 등록할 때마다 버전 번호가 올라간다.
2. Concepts > Model Alias(https://mlflow.org/docs/latest/ml/model-registry/): 등록 모델의 특정 버전을 가리키는, 바꿀 수 있는 이름 붙은 참조다. 별칭을 붙이면 모델 URI나 모델 레지스트리 API에서 그 별칭으로 해당 모델 버전을 가리킬 수 있다.
3. New model deployment tools(https://mlflow.org/docs/latest/ml/model-registry/workflow/#new-model-deployment-tools): 운영 투입과 배포를 위한 MLflow 모델의 생애 주기를 나타내던 것으로, 사용자는 모델을 제안·검증·배포·폐기하며 모델 버전을 none, staging, production, archived의 네 고정 단계로 옮겼다.
4. Concepts > Registered Model(https://mlflow.org/docs/latest/ml/model-registry/): Model Registry에 등록한 MLflow 모델로, 고유한 이름을 가지며 버전, 별칭, 태그와 그 밖의 메타데이터를 담는다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[모델 버전(MLflow)]], [[모델 별칭(MLflow)]], [[모델 스테이지(MLflow)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[등록 모델(MLflow)]]
