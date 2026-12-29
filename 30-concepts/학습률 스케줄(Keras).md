---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["LearningRateSchedule", "learning rate schedule"]
en_label: "learning rate schedule"
definition: "옵티마이저의 학습률이 시간에 따라 바뀌는 방식을 조절하는 데 쓰는 것으로, Keras에서는 LearningRateSchedule이 그 기본 클래스다."
scope_note: "내장 스케줄로 ExponentialDecay, PiecewiseConstantDecay 등이 있다(같은 docstring)."
no_broader: "정의의 상위어가 「…조절하는 데 쓰는 것」으로 개념을 말하지 않는다."
prerequisites: ["[[학습률]]"]
derives_from: ["[[Keras 3 API 문서(Keras)]]"]
---
# 학습률 스케줄(Keras)

> 한 줄 요약: 학습 도중 학습률이 바뀌는 방식을 정하는 Keras 장치다.

## 정의
- 옵티마이저의 학습률이 시간에 따라 바뀌는 방식을 조절하는 데 쓰는 것으로, Keras에서는 LearningRateSchedule이 그 기본 클래스다. [[Keras 3 API 문서(Keras)]]의 「keras.optimizers.schedules.LearningRateSchedule」 항목을 우리말로 옮겼다(https://github.com/keras-team/keras/blob/master/keras/src/optimizers/schedules/learning_rate_schedule.py).

## 헷갈리는 것·비교
- 내장 스케줄로 ExponentialDecay, PiecewiseConstantDecay 등이 있다(같은 docstring).

## 관계
- 먼저 알 것: [[학습률]]. 정의 견줌: 정의가 학습률이 시간에 따라 바뀌는 방식을 조절한다고 적어 학습률 개념을 먼저 알아야 한다.
- 상위 없음: 정의의 상위어가 「…조절하는 데 쓰는 것」으로 개념을 말하지 않는다.

## 키워드 출처
- vault#36 교안 키워드 `learning-rate-schedule`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
