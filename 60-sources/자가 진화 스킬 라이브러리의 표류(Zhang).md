---
type: source
created: 2026-12-27
area: [configuration, quality]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2605.19576
creator: ["Xing Zhang", "Yanwei Cui", "Guanghui Wang", "Ziyuan Li", "Wei Qiu", "Bing Zhu", "Peiyang He"]
claim: 결과에 따른 관리 없이 스킬을 계속 쌓으면 검색이 나빠지고 엉뚱한 스킬이 끼어들어 성능이 스킬 없음 아래로 떨어질 수 있다. 시도 100번 이상 쌓인 뒤 기여 점수가 −0.10 이하인 스킬을 빼고 활성 스킬을 50개로 묶는 규칙이 이를 막았지만, 시도 20번·문턱 0으로 기준을 너무 빨리 잡자 스킬이 2개만 남아 스킬 없음보다 낮아졌다.
checked: 2026-12-27
---
# 자가 진화 스킬 라이브러리의 표류(Zhang)

> 한 줄 요약: LLM이 스스로 쓰고 빼는 스킬 모음이 결과 관리 없이 커지면 조용히 나빠지는 현상(라이브러리 표류)을 보이고, 결과에 따라 스킬을 빼는 규칙과 그 규칙이 지나칠 때의 해를 함께 보인다.

## 출처
- 저자: Xing Zhang, Yanwei Cui, Guanghui Wang, Peiyang He(AWS Generative AI Innovation Center), Ziyuan Li, Wei Qiu, Bing Zhu(HSBC)
- 원제: Library Drift: Diagnosing and Fixing a Silent Failure Mode in Self-Evolving LLM Skill Libraries
- 판: arXiv v1(2026-05-19)~v3(2026-07-29). 설명란: ICML 2026 워크숍 Failure Modes in Agentic AI(FAGEN@ICML 2026) 채택. 워크숍 논문이다.
- 종류: 워크숍 공식 사이트(https://fagen-workshop.github.io/, 2026-12-29 읽음)가 「This is a non-archival venue」라고 밝힌다. 정식 논문집에 실린 판이 아니므로 심사 받은 논문으로 치지 않고 `preprint`로 둔다(vault#229). 더 좋은 자료는 찾아봤으나 못 찾았다.
- 읽은 곳: 초록 쪽과 HTML v3 본문(1~8절, 표 1·2)을 원문으로 읽었다(2026-12-27). 부록 A~D는 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 정의: 결과에 따른 수명 관리 없이 스킬이 끝없이 쌓이면 검색이 나빠지고, 잘못된 스킬이 끼어들고, 성능이 멈춘다. 운영상 정의는 활성 스킬 모음 때문에 기대 pass@1이 스킬 없음 기준선 아래로 떨어지는 것이다. 세 꼴: 정체, 비대, 침식(지나친 퇴출로 모음이 빈다).
2. 빼는 기준: 시도가 N_min(기본 100) 이상 쌓였고 기여 점수 ĉ(s)=(성공−실패)/시도가 −τ(기본 0.10) 이하면 뺀다. 활성 스킬 상한 C=50, 넘으면 기여가 가장 낮은 것을 내보낸다.
3. 기본 설정 결과(MBPP+ 어려운 100문제, 100라운드, seed 3개): 기준선 0.258 → 최고 0.658, 이득 +0.328. 스킬을 넣지 않으면 +0.002.
4. 기준의 한계(A4, 지나친 퇴출): N_min 20, τ 0으로 바꾸자 이득 −0.019로 스킬 없음보다 낮았고 활성 스킬이 2개로 무너졌다. 저자는 이를 경고성 부정 결과라 부른다. 시도 20번에서는 추정 오차가 커진다(Hoeffding 편차 ε≈0.44, 100번에서 ≈0.20).
5. 상한을 100으로 올려도 평균은 비슷했고(+0.317) 흔들림이 커졌다. 상한은 주로 흔들림을 줄인다.
6. 문턱 값은 경험적으로 골랐다. 원리에 따른 보정은 앞으로의 일이다.
7. 한계(7절): 벤치마크 하나, 모델 하나(Claude Opus 4.7), 진단 문턱의 경험적 선택, 여러 단계 에이전트에서의 검증 없음. 사람이 다듬은 스킬 모음은 시험하지 않았다.

## 어디에 쓸까
- 비보관 워크숍 논문이다. aind ADR-0017과 스킬 규칙에서는 우리 시험 결과가 주된 근거이고 이 노트는 보조 근거다(vault#181).
- [[Skills 넣을 곳과 만드는 때]]: 버리는 단계의 근거와 그 한계(적은 사례로 빨리 빼면 해롭다)
- CleverAIFox/aind#115(버리기 단계)
