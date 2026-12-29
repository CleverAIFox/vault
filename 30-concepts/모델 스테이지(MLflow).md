---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/computing-methodologies", "ccs/software-and-its-engineering"]
tags: []
alt_labels: ["model stage"]
en_label: "model stage (MLflow, deprecated)"
definition: "운영 투입과 배포를 위한 MLflow 모델의 생애 주기를 나타내던 것으로, 사용자는 모델을 제안·검증·배포·폐기하며 모델 버전을 none, staging, production, archived의 네 고정 단계로 옮겼다."
scope_note: "같은 쪽은 MLflow 2.9.0부터 모델 스테이지가 폐기 예정(deprecated)이고 다음 주 판에서 없어진다고 적는다. 그 대신 모델 버전 태그와 모델 버전 별칭(alias)을 쓴다."
no_broader: "정의의 상위어가 「…나타내던 것」으로 개념을 말하지 않는다. 상태라는 자료 문장도 찾지 못했다."
related: ["[[MLOps]]"]
derives_from: ["[[MLflow Model Registry 문서(MLflow)]]"]
---
# 모델 스테이지(MLflow)

> 한 줄 요약: MLflow 모델 버전을 none→staging→production→archived로 옮기던, 이제 폐기 예정인 단계 표시다.

## 정의
- 운영 투입과 배포를 위한 MLflow 모델의 생애 주기를 나타내던 것으로, 사용자는 모델을 제안·검증·배포·폐기하며 모델 버전을 none, staging, production, archived의 네 고정 단계로 옮겼다. [[MLflow Model Registry 문서(MLflow)]]의 「New model deployment tools」 항목을 우리말로 옮겼다(https://mlflow.org/docs/latest/ml/model-registry/workflow/#new-model-deployment-tools).

## 헷갈리는 것·비교
- 같은 쪽은 MLflow 2.9.0부터 모델 스테이지가 폐기 예정(deprecated)이고 다음 주 판에서 없어진다고 적는다. 그 대신 모델 버전 태그와 모델 버전 별칭(alias)을 쓴다.

## 관계
- 관련: [[MLOps]]. 자료: 같은 쪽이 폐기 까닭을 'the inflexibility of model stages for expressing MLOps workflows'로 적는다.
- 상위 없음: 정의의 상위어가 「…나타내던 것」으로 개념을 말하지 않는다. 상태라는 자료 문장도 찾지 못했다.

## 키워드 출처
- vault#36 교안 키워드 `model-stage`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
