---
type: source
created: 2026-12-24
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
url: https://arxiv.org/abs/2601.20792
creator: ["Thomas Brackin"]
claim: 여러 LLM의 분류 일치도(일관성)는 사람 주석과의 일치(타당성)와 다르며, 서로 다른 회사 모델도 학습 자료를 공유해 같은 맹점을 가질 수 있어 모델끼리의 일치가 타당성의 증거가 되지 않는다.
checked: 2026-12-24
---
# LLM 일치와 타당성 구분(Brackin)

> 한 줄 요약: 개인정보 처리방침을 세 LLM으로 분류하면서, 모델 간 일치와 사람 기준 타당성을 따로 보고한 연구. "여러 LLM 일치 ≠ 전문가 합의"의 근거다.

## 출처
- 저자·기관: Thomas Brackin. Jurisdiction as Structural Barrier: How Privacy Policy Organization May Reduce Visibility of Substantive Disclosures. arXiv 2601.20792 v1(2026-01-28), cs.CY. 심사 전. 게재판은 못 찾음(2026-12-26, arXiv·Crossref 검색).

## 핵심
1. 세 모델의 일치는 만장일치 78.3%, Fleiss κ 0.858이었고, 사람 주석(OPP-115)과의 Cohen κ는 0.629였다.
2. 저자는 일치도 지표(일관성)와 사람 기준 일치(타당성)를 섞어 읽지 말라고 적는다.
3. 다른 회사 모델도 학습 자료를 공유해 법·규제 글에서 같은 맹점을 보일 수 있고, 그 일치는 공유된 학습 흔적일 수 있다.

## 절별 요약
- 논문의 본 주제는 개인정보 처리방침의 관할별 구성이다. 위 내용은 방법 절(본문 HTML)에서 확인했다.

## 내 생각
- 판정 함수 여럿이 일치해도 확정의 충분조건이 아니다. 정답 세트와의 일치(보정)를 따로 재야 한다.

## 어디에 쓸까
- [[AI 리뷰 층 설계]]
- [[maat 판단 보류와 재시도 정책]]
