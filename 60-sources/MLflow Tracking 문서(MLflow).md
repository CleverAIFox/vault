---
type: source
created: 2026-12-28
area: ["operations"]
subject: ["ccs/computing-methodologies"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://mlflow.org/docs/latest/ml/tracking/
creator: ["MLflow Project"]
claim: "MLflow Tracking은 데이터 과학 코드의 실행(run)을 단위로 메타데이터와 아티팩트를 기록하고, 실험(experiment)으로 실행을 묶는다."
checked: 2026-12-28
---
# MLflow Tracking 문서(MLflow)

> 한 줄 요약: MLflow Tracking은 데이터 과학 코드의 실행(run)을 단위로 메타데이터와 아티팩트를 기록하고, 실험(experiment)으로 실행을 묶는다.

## 출처
- MLflow 3 문서 latest(2026-12-28 접속)
- 읽은 곳: https://mlflow.org/docs/latest/ml/tracking/ (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Concepts > Runs(https://mlflow.org/docs/latest/ml/tracking/): MLflow Tracking에서 데이터 과학 코드 한 조각을 한 번 실행한 것(예: python train.py 한 번)이다. 실행마다 지표, 매개변수, 시작·종료 시각 같은 메타데이터와 아티팩트를 기록한다.
2. Concepts > Experiments(https://mlflow.org/docs/latest/ml/tracking/): MLflow에서 한 과제에 대한 실행과 모델을 묶는 단위다. CLI, API, UI로 만들 수 있다.
3. Concepts > Runs(https://mlflow.org/docs/latest/ml/tracking/): MLflow 실행이 메타데이터와 함께 기록하는, 그 실행의 출력 파일(모델 가중치, 이미지 등)이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[실행(MLflow)]], [[실험(MLflow)]], [[아티팩트(MLflow)]]
