---
type: concept
created: 2026-12-28
area: ["computing", "quality"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["AUC", "ROC 곡선 아래 면적", "area under the ROC curve"]
en_label: "AUC (Area under the ROC curve)"
definition: "이진 분류 모델이 양성 클래스와 음성 클래스를 가려내는 능력을 나타내는 0.0과 1.0 사이의 수로, 1.0에 가까울수록 클래스를 잘 가른다."
scope_note: "자료는 무작위 결과를 내는 모델의 AUC가 0.5라고 적는다."
broader_generic: ["[[척도]]"]
prerequisites: ["[[이진 분류]]"]
related: ["[[분류 임계값]]"]
derives_from: ["[[머신러닝 용어집(Google)]]"]
---
# ROC-AUC

> 한 줄 요약: 분류 모델이 양성과 음성을 얼마나 잘 가르는지 0~1로 나타낸 값이다.

## 정의
- 이진 분류 모델이 양성 클래스와 음성 클래스를 가려내는 능력을 나타내는 0.0과 1.0 사이의 수로, 1.0에 가까울수록 클래스를 잘 가른다. [[머신러닝 용어집(Google)]]의 「AUC (Area under the ROC curve)」 항목을 우리말로 옮겼다(https://developers.google.com/machine-learning/glossary#auc-area-under-the-roc-curve).

## 헷갈리는 것·비교
- 자료는 무작위 결과를 내는 모델의 AUC가 0.5라고 적는다.
- PR-AUC(정밀도-재현율 곡선 아래 면적)는 같은 용어집에 따로 있는 다른 지표다.

## 관계
- 먼저 알 것: [[이진 분류]]. 자료: 정의가 이진 분류 모델의 능력을 나타내는 수라고 적는다.
- 관련: [[분류 임계값]]. 자료: 자료는 AUC가 설정한 분류 임계값을 무시하고 가능한 모든 분류 임계값을 고려한다고 적는다.
- 상위(종류): [[척도]]. 자료: Google 기계학습 단기 과정이 AUC를 모델 성능을 견주는 측정값(measure)이라 적는다.

## 키워드 출처
- vault#36 교안 키워드 `roc-auc`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
