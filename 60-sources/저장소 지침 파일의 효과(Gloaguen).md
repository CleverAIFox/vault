---
type: source
created: 2026-12-27
area: [configuration, quality]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://iclr.cc/virtual/2026/10021235
creator: ["Thibaud Gloaguen", "Niels Mündler-Sasahara", "Mark Niklas Müller", "Veselin Raychev", "Martin Vechev"]
claim: 저장소 지침 파일(AGENTS.md 등)은 코딩 에이전트의 과제 성공률을 대체로 높이지 않으면서 추론 비용을 평균 20% 넘게 늘렸다. LLM이 만든 지침 파일은 8개 설정 중 5개에서 성능을 낮췄고, 개발자가 쓴 파일이 LLM이 만든 파일보다 나았다. 저자는 README에 없는, 에이전트에게 꼭 필요한 지시만 적으라고 권한다. ICLR 2026 워크숍 논문이다.
checked: 2026-12-27
---
# 저장소 지침 파일의 효과(Gloaguen)

> 한 줄 요약: AGENTS.md 같은 저장소 지침 파일이 코딩 에이전트를 돕는지 쟀다. 성공률은 대체로 그대로이고 비용만 늘었다. LLM이 만든 지침 파일은 오히려 낮췄다. ICLR 2026 워크숍 논문이다.

## 출처
- 저자: Thibaud Gloaguen, Niels Mündler-Sasahara, Martin Vechev(ETH 취리히), Mark Niklas Müller, Veselin Raychev(LogicStar.ai)
- 원제: Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?
- 실린 판(2026-12-27 확인): ICLR 2026 Workshop on Memory for LLM-Based Agentic Systems(MemAgents) Oral, https://iclr.cc/virtual/2026/10021235 . 본 학회가 아니라 워크숍이다. 같은 논문이 RSI 워크숍과 Agentic AI in the Wild 워크숍에도 포스터로 실렸다. 판마다 초록 표현이 다르다. MemAgents 판은 성공률이 「나아지지 않음(no improvement)」, arXiv v1과 RSI 판은 「떨어지는 편(tend to reduce)」이다. 이 노트의 「대체로 높이지 않으면서」는 MemAgents 판에 맞춘다. 비용 20% 넘게 증가는 초록에 있다. 실린 판은 초록과 서지만 읽었다(OpenReview PDF가 403). 아래 핵심의 숫자 가운데 초록에 없는 것은 arXiv 판에서 옮긴 것이고, 실린 판에서 같은지는 확인 필요.
- arXiv 판: v1(2026-02-12)~v3(2026-09-29), https://arxiv.org/abs/2602.11988
- 읽은 곳: 초록 쪽 전체와 HTML v3의 1절~4.2절(표 1~3)을 원문으로 읽었다(2026-12-27). 4.3절 이후(행동 분석, 절제 실험, 5절 한계의 대부분)는 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 설정: Claude Code(Sonnet-4.5), Codex(GPT-5.2, GPT-5.1 mini), Qwen Code(Qwen3-30b-coder). SWE-bench Lite 300개(지침 파일 없는 저장소)와 저자가 만든 CTXbench 138개(개발자가 지침 파일을 커밋한 12개 저장소). 조건: 없음, LLM이 만든 파일(각 에이전트의 권장 init 명령), 개발자 파일.
2. 성공률: 지침 파일은 성공률을 대체로 높이지 않는다(초록). LLM이 만든 파일은 8개 설정 중 5개에서 낮췄고 평균 SWE-bench −0.5%, CTXbench −2%다. 유의한 차이는 CTXbench의 LLM 파일 대 개발자 파일(p = 0.038) 하나다. 개발자 파일이 LLM 파일보다 평균 7% 낫다(서론).
3. 비용: 추론 비용이 평균 20% 넘게 늘었다(초록). 예: CTXbench Sonnet-4.5 단계 40.7 → 46.5(LLM), 45.3(개발자), 비용 1.15 → 1.33, 1.30달러.
4. 권고: LLM이 만든 지침 파일은 당분간 빼라(에이전트 개발사의 권고와 반대). 사람이 쓰는 파일에는 README에 없는, 코딩 에이전트에게 필요한 지시만 넣는다. 표준이 아닌 코딩 관행을 알리는 데는 쓸모 있고, 성능을 높이려는 시도는 배포 전에 엄격히 평가해야 한다.
5. 한계: 평가는 파이썬에 한정된다.

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]: AGENTS.md에는 늘 적용되는 것만 짧게 두는 근거
- [[AGENTS.md 형식(agents.md)]]
- 이미 기대는 곳: [[Skills 넣을 곳과 만드는 때]]의 근거 표(2026-12-27 조사에서 링크를 더했다).
