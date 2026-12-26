---
type: source
created: 2026-12-24
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
url: https://arxiv.org/abs/2603.05801
creator: ["Shira Gur-Arieh", "Angelina Wang", "Sina Fazelpour"]
claim: 여러 정당한 해석이 실제로 가능한 용어를 LLM이 하나의 해석으로 확정하는 "모호성 붕괴"는 숙의·논쟁으로 의미를 정하는 인간의 관행을 우회하며, 과정·출력·생태계 세 수준의 인식적 위험을 낳는다.
checked: 2026-12-24
---
# 모호성 붕괴(Gur-Arieh)

> 한 줄 요약: LLM이 열린 개념을 하나의 답으로 닫아 버리는 현상(ambiguity collapse)을 이름 붙이고 위험을 분류한 논문. maat가 해석 분기를 출력으로 두는 근거다.

## 출처
- 저자·기관: Shira Gur-Arieh(Harvard University), Angelina Wang(Cornell Tech), Sina Fazelpour(Northeastern University). Ambiguity Collapse by LLMs: A Taxonomy of Epistemic Risks. arXiv 2603.05801 v1(2026-03-06), cs.CY. 게재: FAccT 2026(Proceedings of the 2026 ACM Conference on Fairness, Accountability, and Transparency), DOI 10.1145/3805689.3806469. 읽은 판은 arXiv v1이다.

## 핵심
1. 정의: 모델이 여러 정당한 해석을 진짜로 허용하는 용어를 만나고도 하나의 해석을 고르는 것. 의미를 협상·논쟁·정당화하는 인간의 과정을 우회하는 "해석적 종결"이다(1절).
2. 위험 분류 세 수준(초록): 과정(숙의 기회, 인지 능력 개발, 논쟁적 용어 형성 기회를 막음), 출력(행위자가 따르는 개념과 이유를 왜곡), 생태계(공유 어휘, 해석 규범, 개념의 변화 방식을 바꿈).
3. 완화 원칙은 학습, 기관 배치 설계, 인터페이스, 불충분하게 정해진 프롬프트 관리의 여러 층에 걸친다. 목표는 모호성을 드러내고 보존하며 책임 있게 다루는 시스템이다(초록, 6절).

## 절별 요약
- 1절의 예: 성행위 묘사 도서를 금지한 법을 따르려고 ChatGPT로 장서를 걸러 낸 아이오와 학군(2023), "혐오 표현" 콘텐츠 심사, 법 해석을 돕는 데 LLM을 쓰는 판사.
- 사례 연구 세 건으로 위험을 보인다. 경험적 측정은 하지 않은 이론·분류 논문이다.

## 내 생각
- maat 결정 노트의 해석 분기 기준(1-1)과 맞닿는다. 단, 이 논문은 "정당한 해석이 여럿"일 때를 다루므로, 해석마다 근거가 있을 때만 분기로 본다는 maat 기준과 같은 방향이다. 모호하다는 사실만으로 분기를 내면 반대로 판단을 미루는 문제가 생긴다.
- 해석 분기를 출력하는 것은 이 논문이 말하는 "모호성을 드러내는" 설계의 한 예로 볼 수 있다(이 노트의 해석).

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
