---
type: source
created: 2026-12-26
area: [quality, testing]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://proceedings.neurips.cc/paper_files/paper/2023/hash/91f18a1287b398d378ef22505bf41832-Abstract-Datasets_and_Benchmarks.html
creator: ["Lianmin Zheng", "Wei-Lin Chiang", "Ying Sheng", "Siyuan Zhuang", "Zhanghao Wu", "Yonghao Zhuang", "Zi Lin", "Zhuohan Li", "Dacheng Li", "Eric P. Xing", "Hao Zhang", "Joseph E. Gonzalez", "Ion Stoica"]
claim: GPT-4 판정자는 MT-bench와 Chatbot Arena에서 사람과 80% 넘게 일치해 사람끼리의 일치와 비슷하지만, 위치·장황함 편향과 수학 채점의 약점이 있고, 자기 선호 편향은 자료가 적어 판단하지 못했다.
checked: 2026-12-26
---
# LLM 판정자와 MT-Bench(Zheng)

> 한 줄 요약: 강한 LLM을 판정자로 써서 사람 선호를 근사하는 방법(LLM-as-a-judge)을 처음 체계적으로 따진 논문이다. 편향 네 가지를 짚고, 두 벤치마크(MT-bench, Chatbot Arena)로 사람과의 일치를 쟀다.

## 출처
- 저자·기관: Lianmin Zheng 외 12명. UC Berkeley, UC San Diego, Carnegie Mellon University, Stanford, MBZUAI(1쪽)
- 원제: Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena
- 실린 곳: Advances in Neural Information Processing Systems 36(NeurIPS 2023) Datasets and Benchmarks Track, 46595~46623쪽, DOI 10.52202/075280-2020(Crossref, 2026-12-26 확인)
- 읽은 곳: NeurIPS 공식 논문집 PDF(https://proceedings.neurips.cc/paper_files/paper/2023/file/91f18a1287b398d378ef22505bf41832-Paper-Datasets_and_Benchmarks.pdf), 게재판. 이 PDF 1쪽 여백에 "arXiv:2306.05685v4 [cs.CL] 24 Dec 2023" 표시가 찍혀 있다. 논문집에 올라간 파일이 arXiv v4와 같은 판이라는 뜻으로 읽힌다.
- 읽은 범위: 2026-12-26에 본문 1~7절(1~10쪽)을 읽었다. 부록(C~F, 표 9 이후)은 읽지 않았다. 그림은 글자 추출로 읽어서 그림 3·4의 막대 수치는 보지 못했다. 아래 쪽은 PDF 쪽이다.

## 핵심
1. 일치율: MT-bench에서 비동점 표만 셀 때(S2) GPT-4와 사람의 일치는 85%로, 사람끼리의 81%보다 높다(4.2절, 표 5, 7~8쪽). Chatbot Arena에서도 비슷하다(표 6, 8쪽).
2. 편향: 위치 편향(답 순서를 바꿔도 같은 판정을 낸 비율이 GPT-4 65.0%, GPT-3.5 46.2%, Claude-v1 23.8%; 표 2, 5쪽), 장황함 편향("반복 목록" 공격 실패율 Claude-v1·GPT-3.5 91.3%, GPT-4 8.7%; 표 3, 5쪽), 수학·추론 채점의 약점(3.3절, 5~6쪽).
3. 자기 선호(self-enhancement) 편향: 사람 판단과 비교하면 GPT-4는 자기에게 승률을 10%, Claude-v1은 25% 더 준다. 그러나 다른 모델도 편들고, GPT-3.5는 자기를 편들지 않는다. "자료가 적고 차이가 작아 모델에 자기 선호 편향이 있는지 판단할 수 없다"고 적는다(3.3절, 5쪽).

## 절별 요약
- 벤치마크(2절, 3~4쪽): MT-bench는 8개 범주 × 10문항 = 80개의 두 턴 질문이다. Chatbot Arena는 익명 두 모델을 나란히 놓고 사용자가 고르는 크라우드 대결이며, 한 달 동안 약 3만 표를 모았다.
- 판정 방식(3.1절, 4쪽): 짝 비교, 단독 채점, 참조 답 안내 채점. 짝 비교는 참가자가 늘면 쌍이 제곱으로 늘고, 단독 채점은 판정 모델이 바뀌면 절대 점수가 흔들릴 수 있다.
- 완화책(3.4절, 6쪽): 순서를 바꿔 두 번 묻고 두 번 다 이겨야 승으로 친다(어긋나면 동점). 소수 예시는 GPT-4의 일관성을 65.0%에서 77.5%로 올리지만 호출 비용이 4배다. 판정자가 먼저 따로 푼 답을 참조로 주면 수학 10문항 실패율이 14/20에서 3/20으로 준다(표 4, 5쪽).
- 실험 규모(4.1절, 7쪽): MT-bench는 모델 6개, 전문가 수준 주석자 58명(대부분 대학원생), 약 3천 표. Chatbot Arena는 3만 표에서 단일 턴 3천 표를 뽑았고 고유 IP 2,114개다.
- 판정자가 사람을 바꾼 경우(4.2절, 7쪽): 사람 선택이 GPT-4와 다를 때 GPT-4 판정을 보여 주자 75%에서 합리적이라고 했고 34%는 선택을 바꿨다.
- 모델 차가 클수록 일치가 높다(그림 2, 7~8쪽): 승률 차가 커지면 GPT-4와 사람의 일치가 70%에서 거의 100%로 오른다.
- 한계(6절, 9쪽): 도움됨만 보고 안전성은 거의 다루지 않았다. 정확성·관련성·창의성을 한 지표로 합쳤다.

## 내 생각
- 자기 선호 편향은 이 논문이 확인한 편향이 아니다. "판단할 수 없다"가 결론이다. 친족 회피를 이 논문으로 받치면 안 되고, 반대·수정 근거 쪽에 둔다.
- 85% 대 81% 비교에 유의성 검정이 없다(본문 1~7절에서 찾지 못함).

## 어디에 쓸까
- [[AI 리뷰 층 설계]]: 6번 친족 회피의 반대·수정 근거. GPT-4와 Claude-v1이 자기에게 승률을 더 줬지만 자기 선호 편향이 있다고 결론 내리지 못했다(3.3절).
