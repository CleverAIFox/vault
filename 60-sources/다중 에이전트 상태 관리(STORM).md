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
url: https://neurips.cc/virtual/2026/poster/151127
creator: ["Mengyang Liu", "Taozhi Chen", "Zhenhua Xu", "Xue Jiang", "Yihong Dong"]
claim: 에이전트마다 git worktree로 작업 공간을 나누면 충돌 해결이 나중의 병합 단계로 밀려 되돌리기 비싸지고, 둘 다 컴파일되지만 합치면 깨지는 의미 충돌은 지금 도구로 자동으로 풀지 못한다. 공유 작업 공간에서 파일 판 번호로 낡은 쓰기를 그 자리에서 거부하는 STORM은 세 모델 평균으로 worktree 방식보다 Commit0-Lite에서 통과율 +26.7점(가중)·+17.0점(매크로), PaperBench에서 +5.2점 높았고 비용 효율은 같거나 나았다. NeurIPS 2026 본 학회 논문이다.
checked: 2026-12-27
---
# 다중 에이전트 상태 관리(STORM)

> 한 줄 요약: 작업 공간을 나누기만 하면 충돌을 나중으로 미룰 뿐이라고 보고, 모든 에이전트가 한 작업 공간을 쓰되 낡은 읽기에 기댄 쓰기를 그 자리에서 거부하는 방식을 제안한다. NeurIPS 2026 본 학회 논문이다.

## 출처
- 저자: Mengyang Liu(상하이교통대, Cortices AI), Taozhi Chen(Emory대), Zhenhua Xu, Xue Jiang, Yihong Dong(베이징대)
- 원제: Multi-agent Collaboration with State Management. STORM은 STate-ORiented Management다.
- 실린 판(2026-12-27 확인): NeurIPS 2026 본 학회 포스터, https://neurips.cc/virtual/2026/poster/151127 . claim의 숫자는 실린 판 초록의 세 모델 평균이다. 앞 판의 claim에 적었던 「Commit0-Lite 18.7점, PaperBench 1.4점」은 arXiv v1에서 옮긴 값이다. 실린 판 초록의 값과 다르고, 이 노트 핵심의 표(Sonnet 4.6)로 셈한 Commit0-Lite 차이 21.6점과도 맞지 않아 어디서 왔는지 확인 필요. 실린 판은 초록과 서지만 읽었다(OpenReview PDF가 403). 아래 핵심의 숫자 가운데 초록에 없는 것은 arXiv 판에서 옮긴 것이고, 실린 판에서 같은지는 확인 필요.
- arXiv 판: v1(2026-05-19), https://arxiv.org/abs/2605.20563, CC BY 4.0
- 읽은 곳: 초록 쪽 전체와 HTML 본문의 앞 약 절반(서론, 2절 STORM, 3절 실험과 표)을 원문으로 읽었다(2026-12-27). 4절 이후와 부록(한계 포함)은 원문으로 읽지 못해 옮기지 않는다.

## 핵심
1. 문제: 여러 에이전트가 한 코드베이스를 동시에 고치면 변경이 조용히 부딪칠 수 있다.
2. 격리의 한계(반대 근거): worktree 같은 격리는 충돌 해결을 병합 단계로 미룬다. 그때는 에이전트가 이미 서로 맞지 않는 설계에 들어선 뒤라 되돌리기 비싸다. 둘 다 컴파일되지만 합치면 깨지는 의미 충돌은 더 어렵고, 지금 도구는 자동으로 풀지 못한다.
3. 방법: 관리자가 주 파일 집합이 겹치지 않게 일을 나누고 검토·커밋한다. 파일마다 판 번호를 두고, 에이전트가 읽은 파일이 모두 본 판 그대로일 때만 쓰기를 받는다. 아니면 쓰기를 거부하고 현재 내용, 차이, 낡은 의존을 돌려준다. 의미 조율을 위해 의도 주석을 남긴다. OpenHands 위에 만들었다.
4. 결과(표 1, Claude Sonnet 4.6): Commit0-Lite 가중 점수 단일 20.7, GitWorktree 24.6, STORM 46.2. PaperBench Code-Dev 68.7, 72.7, 74.1. 다른 모델(Qwen 3.6 Plus, DeepSeek V4 Pro)에서도 PaperBench는 STORM이 높았으나 Commit0-Lite의 모든 행에서 그런 것은 아니다.
5. 3.3절: 지시 수준의 격리와 worktree 격리는 비슷했다(가중 점수 24.0 대 24.6). 이 설정에서 브랜치 분리는 최종 통과율에 영향이 작았다.
6. 3.2절: 엔지니어를 늘릴 때 수확이 줄어드는 것은 STORM보다 일 나누기의 질 때문이다.
7. 평가 범위: 비용 때문에 PaperBench는 Code-Dev 일부만 썼다. 에이전트 틀 하나(OpenHands)와 벤치마크 둘만 썼다.

## 내 생각
- [[비동기 소프트웨어 공학 에이전트 전략(Geng·Neubig)]]은 worktree 격리가 지시 수준 격리보다 낫다고 했고, 이 논문은 둘이 비슷하다고 했다. 같은 벤치마크라도 설정이 달라 결과가 갈린다. Geng·Neubig은 심사 전이고, 이 논문은 NeurIPS 2026에 실렸다.

## 어디에 쓸까
- aind 저장소끼리 주고받는 규칙(CleverAIFox/aind#108): 작업 공간을 나누기만으로는 부족하다는 반대 근거. 합치기 전에 일찍 충돌을 드러내는 장치가 필요하다
