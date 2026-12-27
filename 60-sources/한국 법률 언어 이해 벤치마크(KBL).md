---
type: source
created: 2026-12-27
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2410.08731
creator: ["Yeeun Kim", "Young Rok Choi", "Eunkyung Choi", "Jinhwan Choi", "Hai Jin Park", "Wonseok Hwang"]
claim: 한국 변호사시험 객관식에서 공개 모델(7~72B)과 GPT-3.5는 최빈 답 기준선에 가까웠고 GPT-4도 평균 48.1%였다. 판례·법령 검색(BM25)을 붙이면 GPT-4 지식 과제가 최대 3.3%p 올랐지만 Claude 3·3 Opus는 변호사시험에서 오히려 떨어졌다.
checked: 2026-12-27
---
# 한국 법률 언어 이해 벤치마크(KBL)

> 한 줄 요약: 한국 법률 지식·추론 과제와 변호사시험 객관식으로 모델을 쟀다. 작은 공개 모델은 변호사시험에서 찍기 수준이었고, 검색을 붙여도 늘 오르지는 않았다.

## 출처
- 저자·기관: Yeeun Kim, Eunkyung Choi(서울시립대), Young Rok Choi, Jinhwan Choi(LBox), Hai Jin Park(한양대), Wonseok Hwang(서울시립대, LBox)
- 원제: Developing a Pragmatic Benchmark for Assessing Korean Legal Language Understanding in Large Language Models
- 판: arXiv v1(2024-10-11)뿐이다. 설명란에 「EMNLP 2024 Findings」.
- 읽은 곳: 초록 쪽과 HTML v1 본문 전체(1~7절, 한계, 부록 A, 표 1~16)를 원문으로 읽었다(2026-12-27). 그림 1은 설명문만 봤다.

## 핵심
1. 구성(표 1): 법률 지식 7개 과제 510개, 법률 추론 4개 과제 288개, 변호사시험 객관식 2,510개(형사 520, 민사 910, 공법 520, 직업윤리 560). 변호사 8명이 답을 확인했다. 공개 자료에는 오답이 최대 21% 있었다(부록 A.1).
2. 채점 방식이 다르다(4.1절): 공개 모델은 보기마다 로짓을 비교하고, 상용 모델은 답 글자를 생성한다. 공개 모델은 직접 생성하면 성능이 크게 떨어진다고 한다.
3. 변호사시험 평균(표 2): 최빈 답 기준선 24. EEVE-10.8B 17.7, KULLM3-10.7B 20.0, EXAONE-3.0-7.8B 20.8, Qwen2-7B 28.1, Qwen2-72B 31.1, GPT-3.5 23.1, GPT-4 48.1, Claude-3.5-sonnet 42.5. 저자: 공개 모델과 GPT-3.5는 기준선에 가깝다(5절).
4. 검색(4.2절, 표 2): BM25로 판례 15만 건과 현행 법령·자치법규를 1~8개 붙였다. GPT-4 지식 과제 72.0 → 판례 74.4, 둘 다 75.3. 변호사시험은 Claude-3-sonnet 33.5 → 18.8, Claude-3-opus 41.0 → 32.1로 떨어졌고 Claude-3.5-sonnet은 42.5 → 46.2로 올랐다. 공개 모델에는 검색을 붙인 줄이 없다.
5. 본문과 표가 맞지 않는 곳이 있다: 1절의 「최대 +8.6%」, 5절의 Claude 변호사시험 하락 폭(−8.4, −4.3)이 표 2와 다르다. 숫자는 표 2를 따랐다.
6. 한계: 정답이 분명한 객관식만 다룬다. 서술형 채점을 LLM에 맡기는 것은 정확도가 아직 제한적이라고 한다.

## 내 생각
- 검색 결과를 그대로 붙이면 오히려 떨어질 수 있다는 예다. maat는 판례를 붙이는 효과를 같은 사례끼리 짝지어 재야 한다.
- 2024년 모델 기준이라 maat의 Gemma 4·gpt-oss와 바로 견줄 수 없다. 한국어 법률 문장에서 작은 모델이 약했다는 경고로만 쓴다.

## 어디에 쓸까
- CleverAIFox/maat#75, maat ADR-0004(통과 기준을 못 넘으면 계획이 달라진다)
