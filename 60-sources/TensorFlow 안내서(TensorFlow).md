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
url: https://www.tensorflow.org/guide
creator: ["Google", "TensorFlow team"]
claim: "TensorFlow의 공식 안내서로, 텐서와 변수 같은 기본 자료 구조를 설명한다."
checked: 2026-12-28
---
# TensorFlow 안내서(TensorFlow)

> 한 줄 요약: TensorFlow의 공식 안내서로, 텐서와 변수 같은 기본 자료 구조를 설명한다.

## 출처
- Introduction to Tensors, Introduction to Variables(마지막 갱신 2026-11-05)
- 읽은 곳: https://www.tensorflow.org/guide/tensor, https://www.tensorflow.org/guide/variable (2026-12-28) (2026-12-28, 원문 전체를 받아 읽음)

## 핵심
1. Introduction to Tensors(https://www.tensorflow.org/guide/tensor): 원소가 모두 한 가지 형(dtype)을 갖는 다차원 배열이다. 모든 텐서는 불변이어서 내용을 고칠 수 없고 새 텐서를 만들 수만 있다.
2. Ragged Tensors(https://www.tensorflow.org/guide/tensor#ragged_tensors): 어떤 축을 따라 원소 수가 달라지는 텐서로, tf.ragged.RaggedTensor로 다룬다.
3. Sparse tensors(https://www.tensorflow.org/guide/tensor#sparse_tensors): 아주 넓은 임베딩 공간처럼 희소한 데이터를 효율적으로 저장하려고 TensorFlow가 지원하는 tf.sparse.SparseTensor다.
4. Introduction to Variables(https://www.tensorflow.org/guide/variable): tf.Variable은 연산(op)을 실행해 값을 바꿀 수 있는 텐서를 나타낸다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36).
- [[텐서(TensorFlow)]]
