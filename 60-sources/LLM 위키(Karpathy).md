---
type: source
created: 2026-12-28
area: [methods]
subject: [ccs/information-systems]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: originator
url: https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f
creator: ["Andrej Karpathy"]
claim: LLM이 원자료는 고치지 않고 읽기만 하면서 마크다운 위키를 계속 쓰고 고치며, 주기적으로 쪽 사이 모순, 낡은 주장, 들어오는 링크가 없는 쪽을 검사하는 방식을 제안하지만 효과를 잰 결과는 없다.
checked: 2026-12-28
---
# LLM 위키(Karpathy)

> 한 줄 요약: LLM이 개인 지식 베이스를 위키로 직접 쓰고 고치는 방식을 적은 짧은 글이다. 생각을 적은 글이고, 효과를 잰 숫자는 없다.

## 출처
- 저자: Andrej Karpathy
- 판: GitHub gist `llm-wiki.md`, 2026-04-04 작성, 고친 판 1개.
- 읽은 곳: gist 본문 전체(2026-12-28). 댓글은 저자의 글이 아니라 근거로 쓰지 않는다.

## 핵심
1. 세 층: 고치지 않는 원자료, LLM이 쓰는 마크다운 위키, 규칙을 적은 스키마 파일(CLAUDE.md나 AGENTS.md 같은 것).
2. 작업 셋: 넣기(자료 하나가 위키 쪽 10~15개를 건드릴 수 있고 색인과 기록을 갱신), 묻기(답을 다시 위키에 넣을 수 있음), 검사(lint).
3. 검사는 쪽 사이 모순, 새 자료가 대체한 낡은 주장, 들어오는 링크가 없는 외톨이 쪽, 빠진 상호 참조를 찾는다.
4. 색인 파일은 중간 규모(자료 약 100개, 쪽 수백 개)에서 쓸 만하다고 적는다.
5. 글 스스로 구현이 아니라 생각을 적은 추상적인 글이라고 밝힌다. 효과를 잰 결과는 없다.

## 어디에 쓸까
- [[온톨로지 품질 개선(시험 질문 먼저)]]: 외톨이 노트 검사 같은 방법의 참고. 효과의 근거로 쓰지 않는다(vault#214).
