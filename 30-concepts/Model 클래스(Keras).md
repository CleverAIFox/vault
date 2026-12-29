---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["keras.Model", "compile 메서드(Keras)", "Model.compile", "fit 메서드(Keras)", "Model.fit", "evaluate 메서드(Keras)", "Model.evaluate", "predict 메서드(Keras)", "Model.predict"]
en_label: "keras.Model"
definition: "층(layer)들을 학습·추론 기능을 갖춘 하나의 객체로 묶은 Keras의 모델이다."
no_broader: "정의의 상위어가 Keras의 「모델」(층을 하나의 객체로 묶은 클래스)이라, 수학적 구성물인 기계학습 모델과 뜻이 다르다."
prerequisites: ["[[학습(기계학습)]]", "[[추론(기계학습)]]"]
related: ["[[Keras 모델 구성 방식]]"]
derives_from: ["[[Keras 3 API 문서(Keras)]]"]
---
# Model 클래스(Keras)

> 한 줄 요약: Keras에서 층을 묶어 학습과 예측을 할 수 있게 만든 모델 객체.

## 정의
- 층(layer)들을 학습·추론 기능을 갖춘 하나의 객체로 묶은 Keras의 모델이다. [[Keras 3 API 문서(Keras)]]의 「The Model class」 항목을 우리말로 옮겼다(https://keras.io/api/models/model/#model-class).

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| compile 메서드(Keras) | Model.compile | 모델을 학습할 수 있게 구성하는 Model의 메서드다. | [[Keras 3 API 문서(Keras)]] 「compile method」 https://keras.io/api/models/model_training_apis/#compile-method | `keras-training-loop` |
| fit 메서드(Keras) | Model.fit | 정해진 에포크 수(데이터셋 반복 횟수)만큼 모델을 학습시키는 Model의 메서드다. | [[Keras 3 API 문서(Keras)]] 「fit method」 https://keras.io/api/models/model_training_apis/#fit-method | `keras-training-loop` |
| evaluate 메서드(Keras) | Model.evaluate | 시험 모드에서 모델의 손실 값과 지표 값을 돌려주는 Model의 메서드다. | [[Keras 3 API 문서(Keras)]] 「evaluate method」 https://keras.io/api/models/model_training_apis/#evaluate-method | `keras-training-loop` |
| predict 메서드(Keras) | Model.predict | 입력 표본에 대한 출력 예측을 만드는 Model의 메서드다. | [[Keras 3 API 문서(Keras)]] 「predict method」 https://keras.io/api/models/model_training_apis/#predict-method | `keras-training-loop` |

## 관계
- 먼저 알 것: [[학습(기계학습)]]. 정의 견줌: 정의가 학습 기능을 써서 Model을 정한다.
- 먼저 알 것: [[추론(기계학습)]]. 정의 견줌: 정의가 추론 기능을 써서 Model을 정한다.
- 관련: [[Keras 모델 구성 방식]]. 정의 견줌: Keras 모델 구성 방식은 Model을 만드는 세 방식이고, Model 클래스(Keras) 노트는 그렇게 만든 Model을 학습하고 쓰는 메서드(compile, fit, evaluate, predict)를 담는다.
- 상위 없음: 정의의 상위어가 Keras의 「모델」(층을 하나의 객체로 묶은 클래스)이라, 수학적 구성물인 기계학습 모델과 뜻이 다르다.

## 키워드 출처
- vault#36 교안 키워드 `keras-training-loop`, `keras-training-loop`, `keras-training-loop`, `keras-training-loop`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
