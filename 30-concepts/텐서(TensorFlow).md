---
type: concept
created: 2026-12-28
area: ["computing"]
subject: ["ccs/computing-methodologies"]
tags: []
alt_labels: ["tf.Tensor", "래그드 텐서", "tf.RaggedTensor", "희소 텐서", "tf.SparseTensor", "변수(TensorFlow)", "tf.Variable"]
en_label: "tf.Tensor"
definition: "원소가 모두 한 가지 형(dtype)을 갖는 다차원 배열이다. 모든 텐서는 불변이어서 내용을 고칠 수 없고 새 텐서를 만들 수만 있다."
broader_generic: ["[[배열]]"]
related: ["[[ndarray]]"]
derives_from: ["[[TensorFlow 안내서(TensorFlow)]]"]
---
# 텐서(TensorFlow)

> 한 줄 요약: TensorFlow가 계산에 쓰는, 한 가지 형의 값을 담은 다차원 배열.

## 정의
- 원소가 모두 한 가지 형(dtype)을 갖는 다차원 배열이다. 모든 텐서는 불변이어서 내용을 고칠 수 없고 새 텐서를 만들 수만 있다. [[TensorFlow 안내서(TensorFlow)]]의 「Introduction to Tensors」 항목을 우리말로 옮겼다(https://www.tensorflow.org/guide/tensor).

## 헷갈리는 것·비교
- Google 머신러닝 용어집의 Tensor 항목도 TensorFlow 프로그램의 기본 자료 구조를 가리킨다. 수학의 텐서와는 따로 다룬다.

## 흡수한 개념
아래 개념은 따로 노트를 둘 만큼 이 개념에만 있는 특징, 제약, 관계가 없어 이 노트에 흡수했다(사용자 결정, vault#36 2026-12-28). 옛 이름이나 키워드 이름은 별명으로 남겼다.

| 이름 | 영어 | 정의 | 근거 | 교안 키워드 |
| --- | --- | --- | --- | --- |
| 래그드 텐서 | tf.RaggedTensor | 어떤 축을 따라 원소 수가 달라지는 텐서로, tf.ragged.RaggedTensor로 다룬다. | [[TensorFlow 안내서(TensorFlow)]] 「Ragged Tensors」 https://www.tensorflow.org/guide/tensor#ragged_tensors | `tensor-container` |
| 희소 텐서 | tf.SparseTensor | 아주 넓은 임베딩 공간처럼 희소한 데이터를 효율적으로 저장하려고 TensorFlow가 지원하는 tf.sparse.SparseTensor다. | [[TensorFlow 안내서(TensorFlow)]] 「Sparse tensors」 https://www.tensorflow.org/guide/tensor#sparse_tensors | `tensor-container` |
| 변수(TensorFlow) | tf.Variable | tf.Variable은 연산(op)을 실행해 값을 바꿀 수 있는 텐서를 나타낸다. | [[TensorFlow 안내서(TensorFlow)]] 「Introduction to Variables」 https://www.tensorflow.org/guide/variable | `tensor-container` |

## 관계
- 관련: [[ndarray]]. 자료: TensorFlow 텐서 안내서가 'tensors are (kind of) like np.arrays'라고 적는다.
- 상위(종류): [[배열]]. 정의 견줌: 정의가 「…다차원 배열이다」로 끝난다.

## 키워드 출처
- vault#36 교안 키워드 `tensor`, `tensor-container`, `tensor-container`, `tensor-container`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
