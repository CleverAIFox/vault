---
type: source
created: 2026-12-27
area: [process, construction]
subject: [ccs/software-and-its-engineering, ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.52202/087202-0189
creator: ["Jiayi Geng", "Graham Neubig"]
claim: 관리자 에이전트가 일을 나눠 맡기고 엔지니어 에이전트가 각자 git worktree 브랜치에서 비동기로 일한 뒤 관리자가 main에 합치는 방식(CAID)은 단일 에이전트보다 PaperBench와 Commit0에서 정확도를 높였고, 지시만으로 나눈 공유 작업 공간보다 나았다. 다만 비용이 늘고, 엔지니어를 지나치게 늘리면 통합·충돌 해결 비용 때문에 성능이 떨어진다. COLM 2026 논문이다.
checked: 2026-12-27
---
# 비동기 소프트웨어 공학 에이전트 전략(Geng·Neubig)

> 한 줄 요약: 여러 코딩 에이전트가 브랜치를 나눠 비동기로 일하고 관리자가 합치는 방식(CAID)을 단일 에이전트와 비교했다. 정확도는 올랐지만 비용이 늘고, 병렬을 지나치게 늘리면 오히려 불안정해진다. COLM 2026 논문이다.

## 출처
- 저자: Jiayi Geng, Graham Neubig(카네기멜런대 언어기술연구소)
- 원제: Effective Strategies for Asynchronous Software Engineering Agents
- 실린 판(2026-12-27, 보조 에이전트가 Crossref·학회 쪽으로 확인): COLM 2026(Third Annual Conference on Language Modeling), 5767~5789쪽, DOI 10.52202/087202-0189. 실린 판 본문은 읽지 않았다. 숫자는 arXiv 판에서 옮겼다.
- arXiv 판: v1(2026-03-23), v2(2026-07-08), https://arxiv.org/abs/2603.21489
- 읽은 곳: 초록 쪽 전체와 HTML v2 본문의 앞 약 30%(4.2절까지)를 원문으로 읽었다(2026-12-27). 4.3절 이후, 6절 한계의 본문, 부록은 원문으로 읽지 못해 옮기지 않는다. 6절의 소제목(비용과 실행 시간, 에이전트의 위임 능력, 소프트웨어 밖으로의 일반화)만 목차에서 확인했다.

## 핵심
1. CAID(Centralized Asynchronous Isolated Delegation): 중앙 위임, 비동기 실행, 격리된 작업 공간. OpenHands SDK 위에 만들었다.
2. 브랜치와 병합(2.3절): 관리자가 저장소의 의존 그래프를 만들어 일을 나눈다. 엔지니어마다 main에서 만든 git worktree에서 일하고 자기 브랜치에서 커밋을 낸다. 관리자가 main에 합친다. 충돌이 나면 그 커밋을 낸 엔지니어가 최신 main을 받아 풀고 다시 낸다. `__init__.py` 같은 공유 파일은 제한 파일로 둔다.
3. 주고받기는 자유 대화가 아니라 git 커밋과 정해진 JSON으로 한다.
4. 결과(표 2): 단일 에이전트 대비 PaperBench Claude 4.5 57.2→63.3, MiniMax 2.5 10.5→36.1, GLM 4.7 38.0→45.4. Commit0-Lite Claude 4.5 53.1→59.1, MiniMax 2.5 42.3→57.0, GLM 4.7 42.9→46.5. 초록의 "PaperBench +25.6, Commit0 +14.7"은 MiniMax 2.5의 차이와 같다(초록은 모델을 밝히지 않는다).
5. 비용(Claude, PaperBench): 단일 3.3, CAID 6.5. 실행 시간 1803.5초→2080.4초. 단일 에이전트의 반복 한도를 두 배로 늘려도 거의 나아지지 않았다.
6. 격리 비교(4.1절): 공유 작업 공간에서 지시로만 나눈 "부드러운 격리"는 Commit0-Lite 56.1, PaperBench 55.5로 worktree 격리(59.1, 63.3)보다 낮았고, PaperBench에서는 단일 에이전트(57.2)보다도 낮았다. 저자는 지시 수준의 분리로는 긴 작업에서 간섭을 다 없애지 못한다고 본다.
7. 한계(4.2절): 믿을 만한 조율 없이 병렬을 늘리면 성능이 아니라 안정성이 떨어진다. 엔지니어가 많으면 특히 가까운 모듈을 함께 고칠 때 통합과 충돌 해결 비용이 커진다.

## 어디에 쓸까
- aind 저장소끼리 주고받는 규칙(CleverAIFox/aind#108): 작업 공간을 나누고, 합치는 쪽을 하나로 두고, 정해진 양식으로 주고받는 근거
- [[다중 에이전트 상태 관리(STORM)]]: 같은 벤치마크로 반대 결과를 낸 연구
