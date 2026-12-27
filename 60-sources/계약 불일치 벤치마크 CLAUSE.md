---
type: source
created: 2026-12-24
area: [quality, testing]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://arxiv.org/abs/2511.00340
creator: ["Manan Roy Choudhury", "Adithya Chandramouli", "Mannan Anand", "Vivek Gupta"]
claim: 실제 계약서에 10가지 유형의 미묘한 결함을 넣은 7,500건 넘는 변형 계약으로 평가하면, LLM은 미묘한 오류를 자주 놓치고 그 오류를 법적으로 설명하는 데 더 어려움을 겪는다.
checked: 2026-12-24
---
# 계약 불일치 벤치마크 CLAUSE

> 한 줄 요약: 계약서에 일부러 모순·결함을 심어 LLM이 찾고 법적으로 설명하는지 보는 벤치마크. 찾기도 약하고 설명은 더 약했다.

## 출처
- 저자·기관: Manan Roy Choudhury, Adithya Chandramouli, Mannan Anand, Vivek Gupta(Arizona State University). Better Call CLAUSE: A Discrepancy Benchmark for Auditing LLMs Legal Reasoning Capabilities. arXiv 2511.00340 v2(2026-01-07). 게재: Findings of the Association for Computational Linguistics: EACL 2026, DOI 10.18653/v1/2026.findings-eacl.305. 읽은 판은 arXiv v2다.
- 연도: 2025(arXiv 2511.00340 첫 판)

## 핵심
1. CUAD, ContractNLI의 실제 계약으로 7,500건이 넘는 변형 계약을 만들었다. 페르소나 기반 생성 파이프라인으로 10가지 유형의 이상(anomaly)을 넣었다.
2. 넣은 결함은 법령을 검색하는 RAG 시스템으로 법적 타당성을 검증했고, 대학 법학 쪽 자문을 받았다.
3. 평가한 LLM들은 미묘한 오류를 자주 놓치고, 찾은 오류를 법적으로 정당화하는 데 더 약했다.

## 절별 요약
- 연구 질문 넷: 성능, 프롬프트 민감도, 일반화, 구조화된 신뢰성.

## 내 생각
- "찾기"와 "설명하기"를 따로 채점한다는 점은 maat의 결론·근거 분리 채점(ALCE와 같은 방향)과 맞는다.
- 계약은 사적 문서라 조례·법령 충돌과 대상이 다르다. 결함을 인위로 심는 방식은 maat 음성(적법) 사례가 모자랄 때 합성 시험 사례를 만드는 참고가 된다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
- 보존(2026-12-27 조사, 지금 기대는 노트·ADR 없음). 꺼내 볼 때: maat 판정자의 평가 세트를 설계할 때(CleverAIFox/maat#75 판례 20개 채점 뒤).
