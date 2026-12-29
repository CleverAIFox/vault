---
type: concept
created: 2026-12-28
area: ["methods"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["model persistence", "모델 영속화"]
en_label: "model persistence"
definition: "학습한 scikit-learn 모델을 다시 학습하지 않고 나중에 쓸 수 있도록 영속시켜 두는 일이다."
broader_generic: ["[[프로세스]]"]
prerequisites: ["[[학습(기계학습)]]"]
related: ["[[pickle 역직렬화 코드 실행(Python)]]"]
derives_from: ["[[scikit-learn 사용자 안내서(scikit-learn)]]"]
---
# 모델 저장(scikit-learn)

> 한 줄 요약: 학습이 끝난 모델을 저장해 두었다가 다시 불러 쓰는 일.

## 정의
- 학습한 scikit-learn 모델을 다시 학습하지 않고 나중에 쓸 수 있도록 영속시켜 두는 일이다. [[scikit-learn 사용자 안내서(scikit-learn)]]의 「11. Model persistence」 항목을 우리말로 옮겼다(https://scikit-learn.org/stable/model_persistence.html#model-persistence).

## 관계
- 먼저 알 것: [[학습(기계학습)]]. 정의 견줌: 정의가 학습을 마친 모델을 대상으로 한다.
- 관련: [[pickle 역직렬화 코드 실행(Python)]]. 자료: 같은 쪽의 저장 방법 비교표가 pickle 형식에 대해 'Loading can execute arbitrary code'라고 적는다.
- 상위(종류): [[프로세스]]. 정의 견줌: 정의가 「…영속시켜 두는 일이다」로 끝나 뼈대의 프로세스(「~하는 일」) 기준에 든다.

## 키워드 출처
- vault#36 교안 키워드 `model-persistence`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
