---
type: source
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://keras.io/api/
creator: ["Keras team"]
claim: "Keras 3의 클래스와 함수, 인자를 설명한다."
checked: 2026-12-28
---
# Keras 3 API 문서(Keras)

> 한 줄 요약: Keras 3의 클래스와 함수, 인자를 설명한다.

## 출처
- Keras 3 API documentation, Optimizers / Adam
- 읽은 곳: https://keras.io/api/optimizers/adam/ (2026-12-28)

## 핵심
1. Adam(https://keras.io/api/optimizers/adam/): 1차 모멘트와 2차 모멘트의 적응적 추정에 바탕을 둔 확률적 경사 하강법이다.
2. Models API(https://keras.io/api/models/): Keras 모델을 만드는 세 방식으로, 층의 단순한 목록이며 입력 하나·출력 하나인 층 쌓기에 한정되는 Sequential 모델, 임의의 모델 구조를 지원하는 함수형 API, 모든 것을 처음부터 직접 구현하는 Model 하위 클래스 만들기가 있다.
3. The Model class(https://keras.io/api/models/model/#model-class): 층(layer)들을 학습·추론 기능을 갖춘 하나의 객체로 묶은 Keras의 모델이다.
4. keras.optimizers.schedules.LearningRateSchedule(https://github.com/keras-team/keras/blob/master/keras/src/optimizers/schedules/learning_rate_schedule.py): 옵티마이저의 학습률이 시간에 따라 바뀌는 방식을 조절하는 데 쓰는 것으로, Keras에서는 LearningRateSchedule이 그 기본 클래스다.
5. compile method(https://keras.io/api/models/model_training_apis/#compile-method): 모델을 학습할 수 있게 구성하는 Model의 메서드다.
6. fit method(https://keras.io/api/models/model_training_apis/#fit-method): 정해진 에포크 수(데이터셋 반복 횟수)만큼 모델을 학습시키는 Model의 메서드다.
7. evaluate method(https://keras.io/api/models/model_training_apis/#evaluate-method): 시험 모드에서 모델의 손실 값과 지표 값을 돌려주는 Model의 메서드다.
8. predict method(https://keras.io/api/models/model_training_apis/#predict-method): 입력 표본에 대한 출력 예측을 만드는 Model의 메서드다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[Adam(최적화 알고리즘)]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[Keras 모델 구성 방식]], [[Model 클래스(Keras)]], [[학습률 스케줄(Keras)]]
