---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
en_label: "Adam"
definition: "1차 모멘트와 2차 모멘트의 적응적 추정에 바탕을 둔 확률적 경사 하강법이다."
scope_note: "Keras의 keras.optimizers.Adam이 구현하며, 학습률 기본값은 0.001이다. 자료는 Kingma 외(2014)를 출처로 든다."
related: ["[[학습률]]"]
broader_generic: ["[[옵티마이저(기계학습)]]"]
derives_from: ["[[Keras 3 API 문서(Keras)]]"]
---
# Adam(최적화 알고리즘)

> 한 줄 요약: 기울기의 평균과 분산을 따라 보폭을 조절하는 경사 하강법이다.

## 정의
- 1차 모멘트와 2차 모멘트의 적응적 추정에 바탕을 둔 확률적 경사 하강법이다. [[Keras 3 API 문서(Keras)]]의 「Adam」 항목을 우리말로 옮겼다(https://keras.io/api/optimizers/adam/).

## 헷갈리는 것·비교
- Keras의 keras.optimizers.Adam이 구현하며, 학습률 기본값은 0.001이다. 자료는 Kingma 외(2014)를 출처로 든다.

## 관계
- 관련: [[학습률]]. 자료: Keras Adam의 learning_rate 인자를 'The learning rate'라고 설명한다.
- 상위(종류): [[옵티마이저(기계학습)]]. 자료: Google 머신러닝 용어집의 optimizer 항목이 널리 쓰이는 옵티마이저의 예로 Adam을 든다.

## 키워드 출처
- vault#36 교안 키워드 `adam`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
