---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/computing-methodologies"]
tags: []
en_label: "ways to create Keras models"
definition: "Keras 모델을 만드는 세 방식으로, 층의 단순한 목록이며 입력 하나·출력 하나인 층 쌓기에 한정되는 Sequential 모델, 임의의 모델 구조를 지원하는 함수형 API, 모든 것을 처음부터 직접 구현하는 Model 하위 클래스 만들기가 있다."
broader_generic: ["[[방법]]"]
prerequisites: ["[[기계학습 모델]]"]
related: ["[[Model 클래스(Keras)]]"]
derives_from: ["[[Keras 3 API 문서(Keras)]]"]
---
# Keras 모델 구성 방식

> 한 줄 요약: Sequential 모델, 함수형 API, Model 하위 클래스 만들기의 세 방식이다.

## 정의
- Keras 모델을 만드는 세 방식으로, 층의 단순한 목록이며 입력 하나·출력 하나인 층 쌓기에 한정되는 Sequential 모델, 임의의 모델 구조를 지원하는 함수형 API, 모든 것을 처음부터 직접 구현하는 Model 하위 클래스 만들기가 있다. [[Keras 3 API 문서(Keras)]]의 「Models API」 항목을 우리말로 옮겼다(https://keras.io/api/models/).

## 관계
- 먼저 알 것: [[기계학습 모델]]. 정의 견줌: 정의가 Keras 모델, 곧 기계학습 모델을 만드는 방식이라 모델을 먼저 알아야 한다.
- 관련: [[Model 클래스(Keras)]]. 정의 견줌: Keras 모델 구성 방식은 Model을 만드는 세 방식이고, Model 클래스(Keras) 노트는 그렇게 만든 Model을 학습하고 쓰는 메서드(compile, fit, evaluate, predict)를 담는다.
- 상위(종류): [[방법]]. 정의 견줌: 정의가 Keras 모델을 만드는 세 「방식」이라 적어 각 방식이 방법의 종류다.

## 키워드 출처
- vault#36 교안 키워드 `keras-model-api`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
