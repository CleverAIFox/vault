---
type: source
created: 2026-12-28
area: ["computing", "math", "quality"]
subject: ["ccs/computing-methodologies", "ccs/mathematics-of-computing"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://developers.google.com/machine-learning/glossary
creator: ["Google for Developers"]
claim: "기계학습 용어의 뜻을 항목별로 정의한다."
checked: 2026-12-28
---
# 머신러닝 용어집(Google)

> 한 줄 요약: 기계학습 용어의 뜻을 항목별로 정의한다.

## 출처
- Machine Learning Glossary, Google for Developers, Last updated 2026-12-11 UTC
- 읽은 곳: https://developers.google.com/machine-learning/glossary (2026-12-28)

## 핵심
1. overfitting(https://developers.google.com/machine-learning/glossary#overfitting): 모델이 훈련 데이터에 너무 가깝게 들어맞아 새 데이터에서 올바른 예측을 하지 못하게 되도록 모델을 만드는 것이다.
2. classification threshold(https://developers.google.com/machine-learning/glossary#classification-threshold): 이진 분류에서 로지스틱 회귀 모델의 원시 출력을 양성 클래스나 음성 클래스 예측으로 바꾸는 0과 1 사이의 수로, 모델 훈련이 아니라 사람이 고르는 값이다.
3. regularization(https://developers.google.com/machine-learning/glossary#regularization): 과대적합을 줄이는 모든 장치다. 모델 복잡도에 매기는 벌점으로 정의하기도 한다.
4. linear regression(https://developers.google.com/machine-learning/glossary#linear-regression): 선형 모델이면서 예측이 부동소수점 값인 기계학습 모델이다.
5. AUC (Area under the ROC curve)(https://developers.google.com/machine-learning/glossary#auc-area-under-the-roc-curve): 이진 분류 모델이 양성 클래스와 음성 클래스를 가려내는 능력을 나타내는 0.0과 1.0 사이의 수로, 1.0에 가까울수록 클래스를 잘 가른다.
6. dropout regularization(https://developers.google.com/machine-learning/glossary#dropout-regularization): 신경망 학습에 쓰는 규제의 한 형태로, 경사 단계 한 번마다 네트워크 층의 유닛 가운데 정해진 수를 무작위로 골라 뺀다.
7. early stopping(https://developers.google.com/machine-learning/glossary#early-stopping): 훈련 손실이 다 줄기 전에 훈련을 끝내는 규제 방법으로, 검증 데이터셋의 손실이 늘기 시작할 때, 곧 일반화 성능이 나빠질 때 일부러 훈련을 멈춘다.
8. softmax(https://developers.google.com/machine-learning/glossary#softmax): 다중 클래스 분류 모델에서 가능한 각 클래스의 확률을 정하는 함수로, 그 확률들의 합은 정확히 1.0이다.
9. sigmoid function(https://developers.google.com/machine-learning/glossary#sigmoid-function): 입력값을 보통 0~1이나 -1~+1 같은 제한된 범위로 눌러 담는 수학 함수다.
10. cross-entropy(https://developers.google.com/machine-learning/glossary#cross-entropy): 로그 손실을 다중 클래스 분류 문제로 일반화한 것으로, 두 확률 분포의 차이를 수치로 나타낸다.
11. binary classification(https://developers.google.com/machine-learning/glossary#binary-classification): 서로 배타적인 두 클래스, 곧 양성 클래스와 음성 클래스 가운데 하나를 예측하는 분류 과제다.
12. token(https://developers.google.com/machine-learning/glossary#token): 언어 모델이 학습하고 예측하는 원자 단위로, 보통 단어, 문자, 하위 단어 가운데 하나다.
13. model(https://developers.google.com/machine-learning/glossary#model): 입력 데이터를 처리해 출력을 돌려주는 수학적 구성물이다. 달리 말해 시스템이 예측하는 데 필요한 매개변수와 구조의 집합이다.
14. training(https://developers.google.com/machine-learning/glossary#training): 모델을 이루는 이상적인 매개변수(가중치와 편향)를 정하는 과정이다. 학습하는 동안 시스템은 예제를 읽으며 매개변수를 조금씩 고친다.
15. weight(https://developers.google.com/machine-learning/glossary#weight): 모델이 다른 값에 곱하는 값이다. 학습은 모델의 이상적인 가중치를 정하는 과정이고, 추론은 학습된 가중치로 예측하는 과정이다.
16. loss function(https://developers.google.com/machine-learning/glossary#loss-function): 학습이나 시험 중에 예제 배치의 손실을 계산하는 수학 함수다. 예측을 잘하는 모델에 더 낮은 손실을 돌려준다.
17. large language model(https://developers.google.com/machine-learning/glossary#large-language-model): 적어도 매개변수 수가 아주 많은 언어 모델이다. 느슨하게는 Gemini나 GPT 같은 트랜스포머 기반 언어 모델을 모두 가리킨다.
18. prompt(https://developers.google.com/machine-learning/glossary#prompt): 대규모 언어 모델이 어떤 방식으로 동작하도록 조건을 걸려고 입력으로 넣는 텍스트다.
19. temperature(https://developers.google.com/machine-learning/glossary#temperature): 모델 출력의 무작위성 정도를 조절하는 하이퍼파라미터다. 온도가 높을수록 출력이 더 무작위해지고 낮을수록 덜 무작위해진다.
20. LLM evaluations (evals)(https://developers.google.com/machine-learning/glossary#llm-evaluations-evals): 대규모 언어 모델의 성능을 평가하는 지표와 벤치마크의 집합이다.
21. inference(https://developers.google.com/machine-learning/glossary#inference): 전통적 기계학습에서는 학습된 모델을 레이블 없는 예제에 적용해 예측하는 과정이고, 대규모 언어 모델에서는 학습된 모델로 입력 프롬프트에 대한 응답을 만드는 과정이다.
22. serving(https://developers.google.com/machine-learning/glossary#serving): 학습된 모델을 온라인 추론이나 오프라인 추론으로 예측을 제공할 수 있게 하는 과정이다.
23. embedding vector(https://developers.google.com/machine-learning/glossary#embedding-vector): 넓게 말해, 어떤 은닉층에서 꺼낸, 그 은닉층의 입력을 나타내는 부동소수점 수의 배열이다.
24. neural network(https://developers.google.com/machine-learning/glossary#neural-network): 은닉층을 적어도 하나 가진 모델이다. 컴퓨터로 구현한 신경망을 뇌와 신경계의 신경망과 구별하려고 인공 신경망이라 부르기도 한다.
25. retrieval-augmented generation (RAG)(https://developers.google.com/machine-learning/glossary#retrieval-augmented-generation-rag): 모델을 학습한 뒤에 검색해 온 지식 출처에 대규모 언어 모델(LLM)의 출력을 기대게 해 그 품질을 높이는 기법이다. 학습된 LLM이 믿을 만한 지식 베이스나 문서에서 검색한 정보에 접근하게 해 응답의 정확도를 높인다.
26. entropy(https://developers.google.com/machine-learning/glossary#entropy): 정보 이론에서 확률 분포가 얼마나 예측하기 어려운지를 나타낸 것이다. 각 예(example)가 담은 정보의 양으로 정의하기도 하며, 확률 변수의 모든 값이 같은 확률일 때 가장 크다.
27. machine learning(https://developers.google.com/machine-learning/glossary#machine-learning): 입력 데이터로 모델을 학습시키는 프로그램이나 시스템이다. 학습된 모델은 학습에 쓴 것과 같은 분포에서 뽑은 새(본 적 없는) 데이터로 쓸모 있는 예측을 할 수 있다. 이런 프로그램이나 시스템을 다루는 연구 분야를 가리키기도 한다.
28. artificial intelligence(https://developers.google.com/machine-learning/glossary#artificial-intelligence): 복잡한 과제를 풀 수 있는, 사람이 아닌 프로그램이나 모델이다. 글을 번역하는 프로그램이나 방사선 영상에서 질병을 찾는 모델이 그 예다.
29. gradient(https://developers.google.com/machine-learning/glossary#gradient): 모든 독립 변수에 대한 편미분을 모은 벡터다. 기계학습에서는 모델 함수의 편미분 벡터이며, 가장 가파르게 올라가는 방향을 가리킨다.
30. hallucination(https://developers.google.com/machine-learning/glossary#hallucination): 현실 세계에 관해 주장하는 듯한 생성형 AI 모델이, 그럴듯해 보이지만 사실과 다른 출력을 내는 것이다.
31. few-shot prompting(https://developers.google.com/machine-learning/glossary#few-shot-prompting): 대규모 언어 모델이 어떻게 답해야 하는지 보여 주는 예를 둘 이상("몇 개") 담은 프롬프트다.
32. pre-trained model(https://developers.google.com/machine-learning/glossary#pre-trained-model): 학습을 마친 어떤 모델이나 임베딩 벡터든 가리킬 수 있으나, 요즘은 보통 학습을 마친 대규모 언어 모델이나 다른 형태의 생성형 AI 모델을 가리킨다.
33. validation(https://developers.google.com/machine-learning/glossary#validation): 모델 품질에 대한 첫 평가로, 모델의 예측 품질을 검증 세트에 비추어 확인한다.
34. agent(https://developers.google.com/machine-learning/glossary#agent): 사용자를 대신해 행동을 계획하고 실행하려고 사용자 입력을 두고 추론할 수 있는 소프트웨어다.
35. guardrails(https://developers.google.com/machine-learning/glossary#guardrails): 사람이나 시스템에 대한 해를 막는 모든 소프트웨어나 과정이다. 데이터 유출이나 허가 없는 접근을 막는 것, LLM의 응답에 불쾌한 내용이 없게 하는 것이 그 예다.
36. entropy(https://developers.google.com/machine-learning/glossary#entropy): 두 값 "0"과 "1"만 갖는 집합(예: 이진 분류의 레이블)의 엔트로피로, p를 "1"인 예의 비율, q = 1 − p를 "0"인 예의 비율이라 할 때 H = −p log p − q log q이다.
37. neuron(https://developers.google.com/machine-learning/glossary#neuron): 기계학습에서 신경망 은닉층 안의 한 단위로, 입력값에 저마다의 가중치를 곱한 가중합을 계산하고 그 가중합을 활성화 함수의 입력으로 넘긴다.
38. convolutional filter(https://developers.google.com/machine-learning/glossary#convolutional-filter): 합성곱 연산의 두 참여자 가운데 하나(다른 하나는 입력 행렬의 한 조각)로, 입력 행렬과 랭크는 같고 모양은 더 작은 행렬이다.
39. bucketing; binning (binning 항목: Synonym for bucketing.)(https://developers.google.com/machine-learning/glossary#bucketing): 하나의 특성을, 흔히 값의 범위를 기준으로, 버킷 또는 빈이라 부르는 여러 이진 특성으로 바꾸는 일이다. 이렇게 나뉘는 특성은 흔히 연속 특성이다.
40. batch(https://developers.google.com/machine-learning/glossary#batch): 학습 반복(iteration) 한 번에 쓰는 예(example)의 집합이다.
41. generalization(https://developers.google.com/machine-learning/glossary#generalization): 새로운, 전에 본 적 없는 데이터에 대해 올바른 예측을 하는 모델의 능력이다.
42. data set or dataset(https://developers.google.com/machine-learning/glossary#data-set-or-dataset): 흔히(꼭 그렇지는 않지만) 스프레드시트나 CSV 파일 형식으로 정리된 원시 데이터의 모음이다.
43. optimizer(https://developers.google.com/machine-learning/glossary#optimizer): 경사 하강 알고리즘의 구체적인 구현이다.
44. natural language processing(https://developers.google.com/machine-learning/glossary#natural-language-processing): 언어 규칙을 써서 사용자가 말하거나 입력한 것을 컴퓨터가 처리하도록 가르치는 분야다. 오늘날의 자연어 처리는 거의 모두 기계학습에 기댄다.
45. fully connected layer(https://developers.google.com/machine-learning/glossary#fully-connected-layer): 각 노드가 다음 은닉층의 모든 노드와 연결된 은닉층이다. 밀집층(dense layer)이라고도 한다.
46. outliers(https://developers.google.com/machine-learning/glossary#outliers): 다른 값 대부분에서 멀리 떨어진 값이다.
47. convolutional neural network(https://developers.google.com/machine-learning/glossary#convolutional-neural-network): 층 가운데 적어도 하나가 합성곱층인 신경망이다.
48. sentiment analysis(https://developers.google.com/machine-learning/glossary#sentiment-analysis): 통계 알고리즘이나 기계학습 알고리즘을 써서 서비스, 제품, 조직, 주제에 대한 한 집단의 전반적 태도가 긍정인지 부정인지를 판정하는 일이다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[과대적합]], [[분류 임계값]], [[규제(기계학습)]], [[선형 회귀]], [[ROC-AUC]], [[드롭아웃]], [[조기 종료]], [[소프트맥스 함수]], [[시그모이드 함수]], [[교차 엔트로피]], [[이진 분류]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[토큰(언어 모델)]], [[기계학습 모델]], [[학습(기계학습)]], [[가중치(기계학습)]], [[손실 함수]], [[대규모 언어 모델]], [[프롬프트]], [[온도(생성형 AI)]], [[LLM 평가]], [[추론(기계학습)]], [[모델 서빙]], [[임베딩 벡터]], [[인공 신경망]], [[검색 증강 생성]], [[엔트로피(정보 이론)]], [[머신러닝]], [[인공지능]], [[그래디언트]], [[할루시네이션]], [[퓨샷 프롬프팅]], [[사전 학습 모델]], [[검증(기계학습)]], [[AI 에이전트]], [[가드레일]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[뉴런(인공 신경망)]], [[합성곱 필터]], [[구간화]], [[배치(기계학습)]], [[일반화(기계학습)]], [[데이터셋]], [[옵티마이저(기계학습)]], [[자연어 처리]], [[전결합층]], [[이상치]], [[합성곱 신경망]]
- vault#36에서 정의 근거로 더 쓴 개념 노트: [[감성 분석]]
