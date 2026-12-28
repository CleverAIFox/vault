---
type: source
created: 2026-12-28
area: ["quality", "design"]
subject: ["ccs/human-centered-computing"]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/3729176.3729179
creator: ["Zahra Ashktorab", "Michael Desmond", "Qian Pan", "James Johnson", "Michelle Brachman", "Casey Dugan", "Marina Danilevsky", "Werner Geyer"]
claim: "사내 참가자 34명이 HR 문서 기반 대화 응답을 LLM 제안과 함께 쓴 실험(272건)에서 환각이 든 제안은 데이터 품질을 유의하게 낮췄고, 세 가지 인지 강제 함수는 환각의 해로운 영향을 줄이지 못했으며, 일부 참가자는 자기의 맞는 답에 서로 어긋나는 AI 답을 덧붙였다."
checked: 2026-12-28
---
# 내용 기반 데이터 생성에서의 AI 의존 행동(Ashktorab)

> 한 줄 요약: Buçinca의 인지 강제 함수를 판단 과제에서 LLM과 함께 글을 쓰는 데이터 생성 과제로 옮겨, 효과가 이어지지 않고 새로운 의존 행동이 나타남을 보인 사용자 연구다.

## 출처
- 서지: Zahra Ashktorab, Michael Desmond, Qian Pan, James Johnson, Michelle Brachman, Casey Dugan, Marina Danilevsky, Werner Geyer, Emerging Reliance Behaviors in Human-AI Content Grounded Data Generation: The Role of Cognitive Forcing Functions and Hallucinations, CHIWORK '25: Proceedings of the 4th Annual Symposium on Human-Computer Interaction for Work, 17쪽, 2025, doi:10.1145/3729176.3729179
- 읽은 곳: https://arxiv.org/pdf/2409.08937 (v2, 2025-04-21, 17쪽, 본문 1~9절 전체. 참고문헌은 읽지 않음)

## 핵심
1. 설계(5.2절): 인지 강제 함수 셋(Formulate: 먼저 혼자 답 쓰기, Highlight: 참조 문서와 AI 답의 의미 유사도 강조, Read First: 참조 문서를 먼저 읽기)을 피험자 간으로, 강제 함수 유무와 환각 유무를 피험자 내로 둔 혼합 설계다. 34명이 과제 8개씩, 모두 272건이다.
2. 품질(6.2절, 표 4): 환각이 있으면 품질 점수가 4.34, 없으면 5.77이었다(F(1,229)=73.07, p<.001). 강제 함수 종류, 유무, 환각과의 삼원 상호작용은 유의하지 않아 H2A~H2C를 기각했다.
3. 의존(6.3절, 표 5): 환각이 있으면 AI 제안을 쓴 비율이 0.133, 없으면 0.916이었다(p<.001). 강제 함수가 환각에 대한 반응을 바꾼다는 H4A~H4C는 기각했다. 강제 함수가 없을 때 Formulate 집단이 Highlight 집단보다 AI를 더 쓴 차이는 p=0.0907로 유의 경계에 머물렀다.
4. 의존 유형(6.4절): 과소의존 13명, 적절한 의존 9명, 과의존·과소의존 함께 6명, 과의존만 6명이었다. 적절한 의존자(43.33)와 과소의존자(42.77)가 과의존자(36)와 과의존·과소의존자(34.33)보다 품질 합계가 높았다.
5. 새 의존 행동(6.4.1절, 표 6, 7.2절): 환각 답을 그대로 옮기기, 조금 고치기, 정보 빼기, 맞는 답을 덧붙이기, 문서 내용 덧붙이기 다섯 가지를 찾았다. 저자는 판단 과제의 2×2 의존 틀이 함께 쓰는 글쓰기 상황을 지나치게 단순화한다고 본다. 복사 버튼 기록은 AI 사용의 믿을 만한 지표가 아니었다(표 7).
6. 한계(8절): 고객 지원(HR) 한 분야, 저자 회사 사내 참가자, 작은 표본이다. 저자는 AI가 높은 확신도를 보이지 않을 때에만 강제 함수를 쓰는 조건부 적용을 권한다(7.1절).

## 주의
- 그림 4 설명문은 Formulate와 Highlight의 차이를 유의하다고 적지만 본문 수치는 p=0.0907이다.
- 6.4절 의존 유형의 글머리 정의에 본문 정의와 어긋나는 오기가 있다.
- 품질 평가는 저자 넷이 했고, 맞는 답에 AI 답을 덧붙이는 행동은 정성 코딩 결과로 빈도를 보고하지 않았다.
- 저자 순서는 PDF의 ACM Reference Format을 따랐다(arXiv 메타데이터와 다르다).

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#50, AI 의견과 사람 판단의 순서·비교 화면)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
