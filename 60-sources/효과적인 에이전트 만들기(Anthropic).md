---
type: source
created: 2026-12-26
area: [architecture, construction]
subject: [ccs/computing-methodologies, ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://www.anthropic.com/engineering/building-effective-agents
creator: ["Erik S.", "Barry Zhang", "Anthropic"]
claim: LLM 응용은 가장 단순한 해법에서 시작해 측정으로 효과가 보일 때만 복잡도를 더하고, 정해진 코드 경로를 따르는 워크플로와 LLM이 스스로 과정을 정하는 에이전트를 구분해 고른다.
checked: 2026-12-26
---
# 효과적인 에이전트 만들기(Anthropic)

> 한 줄 요약: Anthropic 엔지니어링 블로그 글이다. 워크플로와 에이전트를 나누고, 다섯 가지 워크플로 형태와 에이전트를 언제 쓸지, 도구 정의를 어떻게 다듬을지 적는다.

## 출처
- 저자·기관: Anthropic. 글 끝에 "Written by Erik S. and Barry Zhang"이라고 적혀 있다. 첫 저자의 성은 페이지에 "Erik S."로만 나온다.
- 원제: Building effective agents(페이지 제목 표시는 "Building effective AI agents")
- 게시일: 2024-12-19(페이지 표시)
- 읽은 곳: https://www.anthropic.com/engineering/building-effective-agents, 공식 블로그 원문. 본문 전체와 부록 1·2를 읽었다(2026-12-26).
- 판 주의: 페이지 맨 위에 "이 글이 다룬 도구 지형은 2024년 12월 이후 많이 바뀌었다"는 안내가 있고 Claude Managed Agents 문서를 가리킨다. 본문 예시도 게시 뒤에 고쳐졌다. 라우팅 예시가 Claude Haiku 4.5·Sonnet 4.5를 들고, 프레임워크 목록 첫머리가 Claude Agent SDK와 AWS Strands Agents SDK다. 언제 고쳤는지는 페이지에 없다.

## 핵심
1. 정의: "Workflows are systems where LLMs and tools are orchestrated through predefined code paths." "Agents ... are systems where LLMs dynamically direct their own processes and tool usage, maintaining control over how they accomplish tasks."(What are agents?)
2. 단순한 것부터: "we recommend finding the simplest solution possible, and only increasing complexity when needed. This might mean not building agentic systems at all." 많은 응용에는 검색과 예시를 붙인 단일 LLM 호출로 충분하다(When (and when not) to use agents).
3. 에이전트의 위험: "The autonomous nature of agents means higher costs, and the potential for compounding errors. We recommend extensive testing in sandboxed environments, along with the appropriate guardrails."(Agents)

## 절별 요약
- 프레임워크(When and how to use frameworks): 추상화 층이 밑의 프롬프트와 응답을 가려 디버깅을 어렵게 하고, 불필요한 복잡도를 부른다. LLM API를 직접 쓰는 것부터 시작하고, 프레임워크를 쓰면 밑의 코드를 이해하라고 한다.
- 기본 단위(augmented LLM): 검색·도구·기억을 붙인 LLM. 쓰임에 맞추고 잘 문서화된 인터페이스를 주라고 한다. 한 방법으로 MCP를 든다.
- 워크플로 다섯 가지:
  - 프롬프트 사슬: 고정된 하위 과제로 깔끔하게 나눌 수 있을 때. 중간 단계에 프로그램 검사("gate")를 둘 수 있다. 지연을 내주고 정확도를 얻는다.
  - 라우팅: 범주가 뚜렷하고 분류가 정확할 때. 쉬운 질문은 작은 모델로, 어려운 질문은 큰 모델로 보낸다.
  - 병렬화: 나누기(sectioning, 독립 하위 과제 동시 실행)와 투표(voting, 같은 과제 여러 번). 안전 검사와 본 응답을 다른 호출로 나누면 한 호출이 둘 다 할 때보다 낫다고 한다. 투표 예로 여러 프롬프트가 코드 취약점을 따로 검토하는 것을 든다.
  - 조정자-작업자: 하위 과제를 미리 알 수 없을 때. 병렬화와 달리 조정자가 입력을 보고 하위 과제를 정한다.
  - 평가자-최적화자: 평가 기준이 뚜렷하고 반복 개선이 측정 가능한 가치를 낼 때. 한 호출이 만들고 다른 호출이 평가·피드백한다.
- 에이전트: 각 단계에서 환경의 "ground truth"(도구 결과, 코드 실행)로 진행을 확인하고, 확인 지점이나 막힐 때 사람에게 돌아온다. 최대 반복 수 같은 멈춤 조건을 둔다. 단계 수를 예측할 수 없는 열린 문제에, 결정에 어느 정도 신뢰가 있을 때 쓴다.
- 요약의 세 원칙: 설계를 단순하게, 에이전트의 계획 단계를 드러내 투명하게, 도구 문서화와 시험으로 에이전트-컴퓨터 인터페이스(ACI)를 다듬기.
- 부록 1: 고객 지원과 코딩 에이전트가 잘 맞는다. 코딩은 자동 시험으로 검증할 수 있지만, 더 넓은 시스템 요구에 맞는지는 사람 검토가 여전히 중요하다고 적는다.
- 부록 2: 도구 정의에도 전체 프롬프트만큼 공을 들인다. 모델이 쓰기 쉬운 형식(diff보다 전체 재작성, JSON 안 코드보다 마크다운)을 고르고, 실수하기 어렵게 인자를 바꾼다(poka-yoke). SWE-bench 에이전트에서 상대 경로 실수가 나자 도구가 늘 절대 경로를 요구하게 바꿨더니 모델이 "flawlessly" 썼다고 적는다.

## 내 생각
- 고객 사례 경험에서 나온 권고이고, 수치 실험이나 비교 자료는 없다. "가장 성공한 구현은 복잡한 프레임워크를 쓰지 않았다"는 첫 문단도 Anthropic의 관찰이다.
- 같은 회사의 [[에이전트용 도구 작성(Anthropic)]]이 부록 2의 도구 설계를 더 자세히 다룬다.

## 어디에 쓸까
- 쓸 곳: CleverAIFox/aind#29(독립 판정 설계 템플릿, aind 0.10.0). 판정자를 정해진 코드 경로의 함수로 둘지 정할 때(2026-12-27 조사).
