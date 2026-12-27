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
url: https://doi.org/10.1145/3769126.3769245
creator: ["Andrew Blair-Stanek", "Benjamin Van Durme"]
claim: 온도 0과 결정성 설정으로 같은 법률 질문을 20번 물어도 상용 LLM 셋이 질문의 10.6~50.4%에서 답을 바꿨고, 실제 판결 결과와의 일치는 46~54%로 반반 수준이었다. ICAIL 2025 논문(5쪽)이다.
checked: 2026-12-27
---
# 법률 질문 답의 불안정성(Blair-Stanek)

> 한 줄 요약: 판결에서 뽑은 어려운 법률 질문 500개를 같은 설정으로 20번씩 물었더니 답이 흔들렸고, 법원 결론과의 일치는 반반 수준이었다. ICAIL 2025 논문이다.

## 출처
- 저자·기관: Andrew Blair-Stanek(University of Maryland School of Law), Benjamin Van Durme(Johns Hopkins University)
- 원제: LLMs Provide Unstable Answers to Legal Questions
- 실린 판(2026-12-27, 보조 에이전트가 Crossref·학회 쪽으로 확인): Proceedings of the Twentieth International Conference on Artificial Intelligence and Law(ICAIL 2025), 425~429쪽, DOI 10.1145/3769126.3769245. 5쪽이라 짧은 논문으로 보인다(확인 필요). 실린 판 본문은 읽지 않았다. 숫자는 arXiv 판에서 옮겼다.
- arXiv 판: v1(2025-01-28), https://arxiv.org/abs/2502.05196
- 읽은 곳: 초록 쪽과 HTML v1 본문 전체(1~6절, 결론, 한계, 부록 A, 표 1~4)를 원문으로 읽었다(2026-12-27). 그림 1·2는 설명문만 봤다.

## 핵심
1. 자료(3절): 판사 한 명이 반대한 미국 연방 항소법원 판결(2대 1) 500건을 o1으로 요약해 다섯 문단짜리 질문으로 만들었다. 사람·회사 이름은 바꿨다. 정답은 실제 다수의견에서 이긴 쪽이다.
2. 설정(4절): gpt-4o-2024-11-20, claude-3-5-sonnet-20241022, gemini-1.5-pro-002. 온도 0, 가능한 결정성 설정을 모두 켰고 gpt-4o는 seed도 고정했다. 질문마다 20번(모델당 1만 번) 물었다.
3. 불안정(5.1절, 표 1): 20번 중 한 번이라도 답이 다르면 불안정으로 본다. Claude-3.5 53/500(10.6%), GPT-4o 215/500(43.0%), Gemini-1.5 252/500(50.4%). 셋 모두 불안정한 질문은 24개였고(독립이면 11.5개), 불안정은 대체로 모델마다 달랐다(표 2).
4. 정답률(5.2절, 표 4): 법원 결론과의 일치는 GPT-4o 53.88%, Claude-3.5 52.89%, Gemini-1.5 46.44%(±0.98). 저자는 앞의 둘이 50%를 조금 넘고, Gemini는 우연보다 못하다고 쓴다.
5. o1(6절): 온도가 1.0으로 고정이라 본 실험에서 빼고, 50문항만 돌렸다. 14/50(28%, ±12%)이 불안정했다.
6. 전문가가 답이 뒤집힌 쌍을 보니 법적 분석이 틀린 것은 없었고, 논거와 이익을 다르게 저울질했다(5.1절).
7. 한계: 상용 모델 셋뿐이라 나중에 재현을 보장하지 못한다. 질문을 o1이 요약해 한쪽으로 기울었을 수 있다(5.2절).

## 내 생각
- maat 시범(CleverAIFox/maat#75)이 사례마다 1번만 돌리면 이 정도의 흔들림을 보지 못한다. 온도 0도 안정을 보장하지 않는다는 근거다.
- 판사 의견이 갈린 사건만 골라 정답률이 반반에 가깝다. 쉬운 사건을 섞으면 숫자가 달라질 수 있어 maat 사건 고르기와 그대로 견주지 않는다.

## 어디에 쓸까
- CleverAIFox/maat#75(통과 기준과 반복 횟수), CleverAIFox/maat#74(재현성)
