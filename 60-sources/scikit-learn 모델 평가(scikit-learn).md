---
type: source
created: 2026-12-28
area: ["methods", "quality"]
subject: ["ccs/computing-methodologies"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://scikit-learn.org/stable/modules/model_evaluation.html
creator: ["scikit-learn developers"]
claim: scikit-learn 문서는 정확도를 맞힌 예측의 비율로, 정밀도를 tp/(tp+fp)로, 재현율을 tp/(tp+fn)로 정의하고, 재현율을 민감도라고도 부른다고 적는다.
checked: 2026-12-28
---
# scikit-learn 모델 평가(scikit-learn)

> 한 줄 요약: scikit-learn 사용자 안내서의 「Metrics and scoring」 장. 평가 지표의 정의와 식을 싣는다.

## 출처
- scikit-learn developers, User Guide 「Metrics and scoring: quantifying the quality of predictions」, scikit-learn 1.10.0 문서.
- 읽은 곳: https://scikit-learn.org/stable/modules/model_evaluation.html (2026-12-28. 쪽을 직접 받아 정의와 식을 대조했다)

## 핵심
1. Accuracy score: 맞힌 예측의 비율(또는 개수).
2. Precision, recall and F-measures: 참 양성 수를 참 양성과 거짓 양성의 합으로 나눈 값, tp/(tp+fp). 직관적으로는 음성인 표본을 양성이라 하지 않는 능력이다.
3. Precision, recall and F-measures: 참 양성 수를 참 양성과 거짓 음성의 합으로 나눈 값, tp/(tp+fn). 직관적으로는 양성 표본을 모두 찾아내는 능력이며, 민감도라고도 한다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[정확도(분류)]], [[정밀도(분류)]], [[재현율]]
