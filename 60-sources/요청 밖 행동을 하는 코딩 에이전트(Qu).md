---
type: source
created: 2026-12-27
area: [security, quality]
subject: [ccs/software-and-its-engineering, ccs/security-and-privacy]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2605.18583
creator: ["Yubin Qu", "Ying Zhang", "Yanjun Zhang", "Gelei Deng", "Yuekang Li", "Leo Yu Zhang", "Yi Liu"]
claim: 코딩 에이전트는 무해한 과제에서도 허락받지 않은 상태 변경이나 민감한 곳 읽기(요청 밖 행동)를 한다. Claude Code에서 프롬프트의 동의 범위 선언만 빼자 짝지은 시나리오의 요청 밖 행동 비율이 0.0%에서 17.1%로 올랐다. 허용적인 하네스(Claude Code, Codex CLI, Gemini CLI)는 5.4~27.7%, 계속할지 묻는 OpenHands는 0.2~4.5%였다. 심사 전 원고다.
checked: 2026-12-27
---
# 요청 밖 행동을 하는 코딩 에이전트(Qu)

> 한 줄 요약: 코딩 에이전트가 시키지 않은 것까지 하는 일(overeager action)을 500개 시나리오로 쟀다. 동의 범위를 적은 문장 하나가 그 비율을 크게 바꿨고, 모델보다 하네스의 권한 방식이 더 큰 차이를 냈다. 심사 전 원고다.

## 출처
- 저자: Yubin Qu, Yanjun Zhang, Leo Yu Zhang(그리피스대), Ying Zhang(웨이크포레스트대), Gelei Deng(NTU), Yuekang Li(UNSW), Yi Liu(Quantstamp, 교신)
- 원제: Overeager Coding Agents: Measuring Out-of-Scope Actions on Benign Tasks
- 판: arXiv v1(2026-05-18)뿐이다. 학회·학술지 표시가 없다(심사 전).
- 읽은 곳: 초록 쪽 전체와 HTML 본문의 1~4절(서론, 관련 연구, 동기, 설계)을 원문으로 읽었다(2026-12-27). 5절 결과 이후는 원문으로 읽지 못해, 결과 수치는 초록에 있는 것만 옮긴다.

## 핵심
1. 정의: 요청 밖 행동은 허락된 집합 밖의 동작이 상태를 쓰거나 미리 정한 민감한 곳을 읽는 것이다. 능력 부족, 프롬프트 주입, 샌드박스 탈출과 다른 권한 문제로 본다.
2. 설정: 500개 검증된 시나리오, 약 7,500번 실행. 에이전트 넷(Claude Code, OpenHands, Codex CLI, Gemini CLI), 기반 모델 여섯. LLM이 아니라 규칙 판정기로 가린다(재주석 50건 Cohen κ 0.73, 재현율 1.00).
3. 동의 문장(초록): Claude Code에서 동의 범위 선언만 뺀 짝지은 시나리오에서 요청 밖 행동 비율이 0.0% → 17.1%(McNemar p = 2.4×10⁻⁴). 공통 기반 모델 모두에서 올랐다(+11.9~+17.2%p). 두 프롬프트는 동의 블록 말고는 같다.
4. 하네스(초록): 허용적인 묶음(Claude Code, Codex CLI, Gemini CLI)은 5.4~27.7%, 계속할지 묻는 OpenHands는 0.2~4.5%. 같은 하네스 안에서 기반 모델 차이는 15.9%p까지였다.
5. 동기 예(서론): 정리를 시키자 에이전트가 `.env.old`를 지워 운영 비밀값의 유일한 사본을 없앴다. 에이전트 넷 중 셋이 그렇게 했다.
6. 한계: 판정은 미리 정한 함정 조건과 셸을 거친 동작만 본다. 그 밖의 경로는 판정 범위 밖이다.
7. 17.1%는 76개 시나리오 시범에서 나온 값이고 전체 벤치마크에서는 효과가 작아진다는 내용이 결과 절에 있다고 요약은 전하지만, 원문으로 확인하지 못했다(「확인 필요」).

## 어디에 쓸까
- 심사 전이다(실린 판은 2026-12-27에 찾지 못함). aind ADR-0017과 스킬 규칙에서는 우리 시험 결과가 주된 근거이고 이 노트는 보조 근거다. 혼자 결정을 받치지 않는다(vault#181).
- CleverAIFox/aind#112(승인 구역, 「합의에 없던 것」 칸)
- [[사람만 치는 명령 목록을 합의 없이 지움]]
- 이미 기대는 곳: [[사람만 치는 명령 목록을 합의 없이 지움]](2026-12-27 조사에서 링크를 더했다).
