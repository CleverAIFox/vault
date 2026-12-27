---
type: source
created: 2026-12-27
area: [configuration, quality]
subject: [ccs/computing-methodologies, ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://neurips.cc/virtual/2026/poster/139353
creator: ["Xiangyi Li", "Yimin Liu", "Wenbo Chen", "Bingran You", "Zonglin Di"]
claim: 사람이 다듬은 스킬은 87개 과제에서 18개 모델·하네스 조합 모두의 평균 통과율을 높였고(평균 33.9%→50.5%, 과제 13개에서는 낮췄다) 에이전트가 스스로 만든 스킬은 세 조합 모두에서 스킬 없음보다 낮았다(−8.1~−11.5%p). 짧고 초점 있는 스킬이 길고 망라한 스킬보다 나았다. NeurIPS 2026 Evaluations and Datasets 트랙 논문이다.
checked: 2026-12-27
---
# 에이전트 스킬 효과 벤치마크(SkillsBench)

> 한 줄 요약: 87개 과제에서 스킬이 에이전트를 얼마나 돕는지 쟀다. 사람이 다듬은 스킬은 모든 조합에서 평균을 올렸고(과제 13개에서는 낮췄다), 에이전트가 스스로 쓴 스킬은 오히려 낮췄다. NeurIPS 2026 Evaluations and Datasets 트랙 논문이다.

## 출처
- 저자: Xiangyi Li 외 76명(BenchFlow 등 36개 소속)
- 원제: SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks
- 실린 판(2026-12-27 확인): NeurIPS 2026 Evaluations and Datasets 트랙 포스터, https://neurips.cc/virtual/2026/poster/139353 . 초록의 과제 87개, 조합 18개, 33.9%→50.5%는 노트와 같다. 실린 판의 저자는 61명이고 다섯째가 Yifeng He다(creator는 arXiv 판 순서). 실린 판은 초록과 서지만 읽었다(OpenReview PDF가 403). 아래 핵심의 숫자 가운데 초록에 없는 것은 arXiv 판에서 옮긴 것이고, 실린 판에서 같은지는 확인 필요.
- arXiv 판: v1(2026-02-13)~v4(2026-06-14), https://arxiv.org/abs/2602.12670
- 읽은 곳: 초록 쪽 전체와 HTML v4 본문의 약 앞 80%(초록~8절, 표 2·3, 5.1절, 6.1절 한계)를 원문으로 읽었다(2026-12-27). 부록 D.6 이후는 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 설정: 8개 분야 87개 과제(400개 제출 중), 하네스 넷(OpenHands, Gemini CLI, Claude Code, Codex CLI), 모델·하네스 조합 18개, 조건마다 3번. 판정은 결정적 검사기(LLM 판정 아님).
2. 사람이 다듬은 스킬: 평균 통과율 33.9% → 50.5%(+16.6%p, 정규화 이득 25.5%). 18개 조합 모두 올랐다(+4.1~+25.7%p). 스킬은 기여자가 벤치마크와 따로 공개 저장소나 경험에서 썼고, 과제 지시는 어떤 스킬을 쓸지 말하지 않는다.
3. 스스로 만든 스킬(세 조합만): 스킬 없음보다 낮았다. Claude Code+Opus 4.7 −8.1%p, Codex+GPT-5.5 −11.3%p, Gemini CLI+Gemini 3.1 Pro −11.5%p. 같은 조합에서 사람이 다듬은 스킬은 +18.2~+24.8%p. 저자는 만든 스킬을 찾지 못함, 만드는 일이 푸는 일을 밀어냄, 확신에 찬 틀린 내용을 원인으로 들고, 이 차이에 내용 품질과 다른 효과가 섞여 있다고 적는다.
4. 길이와 개수: 간결 +19.0, 보통 +21.5, 상세 +14.5, 망라 +0.7%p. 스킬 1개 +18.0, 2~3개 +19.0, 4개 이상 +10.1%p. 저자: 초점 있는 절차 안내가 망라한 글보다 낫다.
5. 87개 중 13개 과제는 스킬이 오히려 낮췄다. 분야별 이득은 자연과학 +28.8%p에서 소프트웨어 공학 +11.6%p, 수학 +9.7%p까지 달랐다.
6. 한계(6.1절): 터미널·컨테이너 과제라 GUI, 다중 에이전트, 아주 긴 작업에 옮겨지지 않을 수 있다. 스킬을 넣으면 맥락이 길어지므로 이득의 일부는 절차가 아니라 "더 많은 맥락" 때문일 수 있다.

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]: 사람 승인과 시험 단계를 두는 근거, 스킬을 짧게 쓰는 근거
- CleverAIFox/aind#115(스킬 6단계)
