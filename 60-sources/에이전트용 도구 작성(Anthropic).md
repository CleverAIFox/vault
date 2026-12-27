---
type: source
created: 2026-12-25
area: [design, construction]
subject: [ccs/computing-methodologies, ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://www.anthropic.com/engineering/writing-tools-for-agents
creator: ["Ken A", "Anthropic"]
claim: 에이전트용 도구는 실제 작업으로 만든 평가로 고치고, 떼어 둔 시험 세트로 과적합을 막으며, 응답은 짧고 신호가 큰 값으로 돌려준다.
checked: 2026-12-25
---
# 에이전트용 도구 작성(Anthropic)

> 한 줄 요약: 에이전트가 쓸 도구를 평가로 다듬는 방법을 적은 Anthropic 엔지니어링 글이다.

## 출처
- 저자·기관: Ken A, Anthropic
- 원제: Writing effective tools for agents — with agents
- 날짜: 2025-09-11

## 핵심
1. 평가 과제는 실제 쓰임에서 만들고, 과제마다 확인할 수 있는 결과를 붙인다.
2. 내부 평가에 과적합하지 않도록 떼어 둔 시험 세트(held-out test set)로 잰다.
3. 도구 응답은 사람이 읽는 이름 같은 신호 큰 값을 돌려주고 길이를 줄인다.

## 절별 요약
- 평가: 정답 확인은 정확 일치나 LLM 판정기로 한다. 사소한 차이로 맞는 답을 버리지 않게 한다.
- 지표: 정확도와 함께 실행 시간, 도구 호출 수, 토큰, 도구 오류를 본다.
- 고르기: API 끝점을 하나씩 감싸지 않고, 일의 흐름을 묶은 도구를 둔다.
- 이름: 서비스와 자원 이름으로 묶는다. 예를 들어 `asana_projects_search`처럼 짓는다.
- 응답: `response_format`으로 자세한 답과 짧은 답을 고르게 한다.
- 길이: Claude Code는 도구 응답을 기본 25,000토큰으로 묶는다.
- 오류: 오류 응답은 고칠 방법을 알려 준다. 불투명한 코드나 추적 기록만 주지 않는다.

## 어디에 쓸까
- [[골든셋]]
