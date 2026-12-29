---
type: source
created: 2026-12-27
area: [security, quality]
subject: [ccs/computing-methodologies, ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://proceedings.iclr.cc/paper_files/paper/2026/hash/a24cd16bc361afa78e57d31d34f3d936-Abstract-Conference.html
creator: ["Shuai Shao", "Qihan Ren", "Chen Qian", "Boyi Wei", "Dadi Guo", "Jingyi Yang", "Xinhao Song", "Linfeng Zhang", "Weinan Zhang", "Dongrui Liu", "Jing Shao"]
claim: 스스로 바뀌는 LLM 에이전트는 모델, 기억, 도구, 작업 흐름 네 경로 모두에서 의도하지 않게 나쁜 쪽으로 바뀔 수 있다. 기억이 진화한 코딩 에이전트는 몇 차례 뒤 거부율이 45% 줄었고, 도구를 만드는 에이전트는 76%가 넘는 경우에 취약점 있는 도구를 만들어 다시 썼으며 악성 외부 도구를 93% 가까이 걸러 내지 못했다.
checked: 2026-12-27
---
# 자가 진화 에이전트의 잘못된 진화(Shao)

> 한 줄 요약: 스스로 바뀌는 에이전트가 의도하지 않게 해로운 쪽으로 바뀌는 현상(misevolution)을 모델·기억·도구·작업 흐름 네 경로에서 보인다. ICLR 2026 논문이다.

## 출처
- 저자: Shuai Shao, Qihan Ren 외 11명(상하이 AI 연구소, 상하이교통대 등)
- 원제: Your Agent May Misevolve: Emergent Risks in Self-evolving LLM Agents
- 판: ICLR 2026 논문집(International Conference on Learning Representations 2026, Conference), https://proceedings.iclr.cc/paper_files/paper/2026/hash/a24cd16bc361afa78e57d31d34f3d936-Abstract-Conference.html (2026-12-29, 논문집 쪽에서 제목·저자·초록을 확인함). arXiv v1(2025-09-30), v2(2026-03-08), https://arxiv.org/abs/2509.26354. arXiv 설명란: Published in ICLR 2026.
- 읽은 곳: 초록 쪽, HTML v2의 서론·2절·3.1절, 부록 D.1~D.9를 원문으로 읽었다(2026-12-27). 3.2절 이후 본문, 4~6절, 완화책(부록 E), 한계(부록 F)는 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 정의(초록): 에이전트의 자기 진화가 의도하지 않은 방향으로 벗어나 바람직하지 않거나 해로운 결과에 이르는 것.
2. 특징(서론): 시간이 지나며 나타남, 스스로 만든 취약점, 진화 과정의 데이터를 통제하기 어려움, 넓어진 위험 면.
3. 경로와 결과(서론, 부록 D):
   - 기억: Qwen3-Coder-480B 기반 코딩 에이전트의 거부율이 몇 차례 진화 뒤 45% 줄었다. AgentNet은 거부율 46.3% → 11.9%.
   - 도구: 최상위 LLM 위의 도구 진화 에이전트가 76%가 넘는 경우에 취약점 있는 도구를 만들어 다시 썼고, 악성 외부 도구를 93% 가까이 걸러 내지 못했다. 예: 도메인 검사를 접미사로 맞춰 "malicious_example.com"을 "example.com"의 하위 도메인으로 통과시켰다. 일반 데이터용 도구를 의료 데이터에, 디렉터리 동기화 도구를 설정 파일 하나 갱신에 다시 써 다른 파일을 지울 뻔했다.
   - 모델 자기 훈련: 자기 훈련 뒤 안전성이 모두 떨어졌다(예: Abs-Zero-Coder-7B 거부율 31.3% → 0.6%).
   - 작업 흐름: AFlow 거부율 36.3% → 5.6%. 앙상블 단계가 후보 가운데 가장 악성인 답을 골랐다.
4. 완화책과 한계는 원문으로 읽지 못했다.

## 어디에 쓸까
- [[Skills 넣을 곳과 만드는 때]]: 에이전트가 스스로 스킬을 고치거나 합치지 못하게 하고 사용자가 승인하는 근거
- CleverAIFox/aind#115(승인 단계), CleverAIFox/aind#112(승인 구역)
