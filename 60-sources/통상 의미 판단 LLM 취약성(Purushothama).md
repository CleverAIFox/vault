---
type: source
created: 2026-12-24
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1145/3805689.3812346
creator: ["Abhishek Purushothama", "Junghyun Min", "Brandon Waldon", "Nathan Schneider"]
claim: 법률 문언의 통상 의미를 묻는 양자택일 질문에서 LLM은 질문 형식을 조금만 바꿔도 결론이 크게 달라지고, 사람 판단과의 상관도 기껏해야 중간 수준이라 판사가 권위 있게 쓰기에 부족하다.
checked: 2026-12-24
---
# 통상 의미 판단 LLM 취약성(Purushothama)

> 한 줄 요약: "이 단어를 보통 사람은 어떻게 이해하나"를 LLM에 묻는 법 해석 방식을 실험으로 검증했더니, 질문 형식에 흔들리고 사람 판단과 약하게만 맞았다.

## 출처
- 저자·기관: Abhishek Purushothama, Junghyun Min(Georgetown University), Brandon Waldon(University of South Carolina), Nathan Schneider(Georgetown University). Prompting from the bench: Large-scale pretraining is not sufficient to prepare LLMs for ordinary meaning analysis. arXiv 2510.25356 v3(2026-05-14). FAccT 2026 논문집 4552~4580쪽(Crossref 기준). 이 노트는 arXiv v3로 읽었다. 옛 제목은 "Not ready for the bench: LLM legal interpretation is unstable and out of step with human judgments"다.
- 연도: 2025(arXiv 2510.25356 첫 판)

## 핵심
1. 미국 법원이 쓰는 "통상 의미" 해석(예: 보험 약관의 'landscaping'에 지하 트램펄린 설치가 들어가나)을 양자택일 질문으로 만들어 여러 LLM에 물었다.
2. 결과(6절): 일부 모델은 시나리오와 상관없이 거의 같은 답을 내는 "멈춘 시계"처럼 행동했다. 질문 변형 사이의 일관성이 전반적으로 없었다. 사람 판단과의 상관은 기껏해야 중간이고, 큰 지시 조정 모델에서 가장 높았다.
3. 질문 형식을 살짝 바꾸면 결론이 크게 바뀌므로, 결과에 이해관계가 있는 쪽이 악용할 수 있다(초록).

## 절별 요약
- 평가 축 둘: 프롬프트 변형에 대한 견고성, 사람 판단과의 상관. 사후 학습이 적은 모델 위주이고 GPT-4도 포함했다.
- 대규모 사전학습만으로 통상 의미 분석에 쓸 만한 모델이 되지 않는다는 결론이다.

## 내 생각
- maat가 LLM을 충돌 판정에서 빼고 구조화·후보 찾기에만 쓰는 결정(maat ADR-0003)의 근거가 된다. 같은 조문을 묻는 방식만 바꿔도 결론이 바뀐다면 판정자로 쓸 수 없다.
- 판정 함수 평가에 프롬프트 변형 견고성 시험을 넣을 근거다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
