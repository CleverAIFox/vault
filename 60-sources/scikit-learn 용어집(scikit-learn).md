---
type: source
created: 2026-12-28
area: ["methods"]
subject: ["ccs/computing-methodologies"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://scikit-learn.org/stable/glossary.html
creator: ["scikit-learn developers"]
claim: scikit-learn 용어집은 특성, 표본, 타깃(레이블), 지도 학습, 매개변수(하이퍼파라미터) 같은 기계학습 용어를 scikit-learn에서 쓰는 뜻으로 정한다.
checked: 2026-12-28
---
# scikit-learn 용어집(scikit-learn)

> 한 줄 요약: scikit-learn 문서의 용어집. 기계학습 일반 용어와 API 관례를 함께 정한다.

## 출처
- scikit-learn developers, 「Glossary of Common Terms and API Elements」, scikit-learn 1.10.0 문서.
- 읽은 곳: https://scikit-learn.org/stable/glossary.html (2026-12-28. 보조 에이전트가 읽고 보고한 뒤, 쪽을 직접 받아 항목 원문을 대조했다)

## 핵심
1. feature, features, feature vector: 표본으로 뽑은 대상을 수치나 범주 값으로 대응시키는 함수. 흔히 그 값 자체, 곧 표본을 나타내는 벡터의 각 원소를 가리키기도 한다.
2. target, targets: 지도 학습(과 준지도 학습)의 종속 변수. 추정기의 fit에 y로 넘긴다. 종속 변수, 결과 변수, 반응 변수, 정답(ground truth), 레이블이라고도 한다.
3. supervised, supervised learning: 모델을 학습할 때 표본마다 기대하는 예측(레이블이나 정답)이 y로 주어지는 학습. 분류기와 회귀기가 이 방식을 쓴다.
4. hyperparameter → parameter: 추정기를 만들 때 정하는 추정기의 설정. 예를 들어 RandomForestClassifier의 max_depth와 random_state가 그렇다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[특성(기계학습)]], [[레이블(기계학습)]], [[지도 학습]], [[하이퍼파라미터]]
