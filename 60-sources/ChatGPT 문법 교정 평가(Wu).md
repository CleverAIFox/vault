---
type: source
created: 2026-12-27
area: [quality]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2303.13648
creator: ["Haoran Wu", "Wenxuan Wang", "Yuxuan Wan", "Wenxiang Jiao", "Michael R. Lyu"]
claim: 영어 문법 교정 문장 100개에서 ChatGPT는 GECToR와 Grammarly보다 재현율은 높고 정밀도와 F0.5는 낮았으며, 사람 평가 20문장에서 지나친 교정이 30건으로 두 도구(0건, 1건)보다 훨씬 많았다. 심사 전 원고다.
checked: 2026-12-27
---
# ChatGPT 문법 교정 평가(Wu)

> 한 줄 요약: ChatGPT를 CoNLL-2014 영어 문장 100개로 Grammarly·GECToR와 비교했다. ChatGPT는 되도록 많이 고치려 해 지나친 교정이 많았다. 심사 전 원고다.

## 출처
- 저자: Haoran Wu, Wenxuan Wang, Yuxuan Wan, Michael R. Lyu(홍콩중문대), Wenxiang Jiao(Tencent AI Lab)
- 원제: ChatGPT or Grammarly? Evaluating ChatGPT on Grammatical Error Correction Benchmark
- 판: arXiv v1(2023-03-15)뿐이다. 설명란에 "Working in progress"라고 적혀 있고 학회·학술지 표시가 없다(심사 전).
- 읽은 곳: arXiv 초록 쪽과 HTML 본문 전체(2026-12-27). PDF와는 대조하지 않았다.

## 핵심
1. 자료: CoNLL-2014 시험 집합에서 문장 100개. 초록은 무작위로 골랐다고 하고 자료 절은 차례대로 뽑았다고 해 서로 다르다.
2. 비교 대상: Grammarly, GECToR(RoBERTa). ChatGPT는 API가 아니라 손으로 물었고 프롬프트는 하나다.
3. 자동 지표(표 2): 정밀도/재현율/F0.5가 GECToR 71.2/38.4/60.8, Grammarly 67.3/51.1/63.3, ChatGPT 51.2/62.8/53.1. 긴 문장에서 특히 낮다.
4. 지나친 교정: ChatGPT는 되도록 많은 오류를 고치려 해 지나친 교정이 많아질 수 있다. 하나씩 고치는 데 그치지 않고 구절의 겉표현이나 문장 구조를 바꾸려 한다.
5. 사람 평가(표 6, 20문장, 덜 고침/잘못 고침/지나치게 고침): GECToR 13/4/0, Grammarly 14/0/1, ChatGPT 3/3/30.
6. 저자 결론: 자동 지표가 ChatGPT를 크게 낮춰 보며 문법 교정에 유망한 도구일 수 있다.
7. 한계(저자): 자료 하나(100문장), 프롬프트 하나, 지표 셋, 사람 평가 20문장·평가자 2명. 영어만 다룬다.

## 내 생각
- 저자는 지나친 교정을 자동 지표의 약점으로 읽는다. 원문을 그대로 살려야 하는 일(가사 받아 적기, 조문 인용)에서는 같은 결과가 위험 신호다.
- 표본이 작고 2023년 초의 ChatGPT다. 지금 모델에 그대로 적용된다고 볼 수 없다.

## 어디에 쓸까
- 같은 주제의 심사 받은 논문 [[영어 학습자 문법 교정 프롬프팅(Davis)]]로 바꾼다. ptah ADR-0002가 이 노트를 가리키므로 CleverAIFox/ptah#34가 끝난 뒤 뺄지 사용자에게 묻는다(vault#181).
- Ptah ADR-0002: LLM에 가사를 고치게 할 때 지나친 교정을 막는 장치
- maat: 모델이 인용 문구를 고쳐 쓰는 위험([[maat 판단 보류와 재시도 정책]] 4절 인용 검증)
- 이미 기대는 곳: ptah ADR-0002(지나친 교정 막기). 노트 링크 요청은 CleverAIFox/ptah#16(2026-12-27 조사).
