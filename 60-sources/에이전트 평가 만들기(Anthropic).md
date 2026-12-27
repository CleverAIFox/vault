---
type: source
created: 2026-12-27
area: [quality, testing]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
creator: ["Mikaela Grace", "Jeremy Hadfield", "Rodrigo Olivares", "Jiri De Jonghe"]
claim: 처음 평가는 실제 실패에서 뽑은 과제 20~50개로 시작해도 되고, 같은 과제를 여러 번 돌려 pass@k와 pass^k로 보고, 행동이 일어나야 할 경우와 일어나면 안 될 경우를 고르게 넣으라고 권한다.
checked: 2026-12-27
---
# 에이전트 평가 만들기(Anthropic)

> 한 줄 요약: Anthropic이 AI 에이전트 평가를 처음 만드는 순서를 정리한 글. 작게 시작하고, 여러 번 돌리고, 한쪽으로 치우치지 않게 고르라고 한다.

## 출처
- 저자·기관: Mikaela Grace, Jeremy Hadfield, Rodrigo Olivares, Jiri De Jonghe(Anthropic Engineering). 「Demystifying evals for AI agents」, 2026-01-09.
- 읽은 곳: 글 전체(모든 절과 부록 「Eval frameworks」)를 원문으로 읽었다(2026-12-27).

## 핵심
1. 문제 수(「Collect tasks」의 Step 0): 실제 실패에서 뽑은 간단한 과제 20~50개면 좋은 시작이다. 초기에는 변화의 효과가 커서 작은 표본으로도 된다. 수백 개가 있어야 한다고 생각해 미루지 말라고 한다.
2. 여러 번 돌리기(「non-determinism」 절): 같은 과제도 회차마다 결과가 달라 여러 번 돌린다. pass@k는 k번 중 한 번이라도 맞을 확률, pass^k는 k번 모두 맞을 확률이다(예: 한 번에 75%면 3번 모두는 약 42%). 한 번 성공이 중요하면 pass@k, 일관성이 중요하면 pass^k. 권장 회수는 적혀 있지 않다.
3. 고른 구성(Step 3): 행동이 일어나야 할 경우와 일어나면 안 될 경우를 함께 시험한다. 한쪽만 시험하면 한쪽으로만 최적화된다.
4. 채점(Step 5): 되도록 결정적 채점기를, 필요할 때 LLM 채점기를 쓴다. LLM 채점기는 사람 전문가와 맞춰 보고, 「Unknown」으로 빠질 길을 준다.
5. 기록을 읽는다(Step 6): 채점기가 잘 도는지는 여러 회차의 기록과 점수를 읽어야 안다.

## 내 생각
- maat#75의 20건, 무효·유효 반반은 이 글의 시작 규모와 고른 구성에 맞는다. 반복 횟수는 이 글이 정해 주지 않으므로 따로 정한다.
- 법원 결론이라는 결정적 정답이 있어 LLM 채점기가 필요 없다.

## 어디에 쓸까
- CleverAIFox/maat#75
