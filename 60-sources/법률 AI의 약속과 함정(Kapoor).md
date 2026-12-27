---
type: source
created: 2026-12-27
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: preprint
url: https://arxiv.org/abs/2402.01656
creator: ["Sayash Kapoor", "Peter Henderson", "Arvind Narayanan"]
claim: 판결 결과를 「예측」한다는 논문 171편 가운데 12편(7%)만 실제로 예측했고, 나머지는 결론이 든 판결문으로 결론을 맞혀 정확도를 크게 부풀렸다. 결론이 새지 않게 한 연구의 정확도는 훨씬 낮았다.
checked: 2026-12-27
---
# 법률 AI의 약속과 함정(Kapoor)

> 한 줄 요약: 법률 AI 평가의 함정을 정리한 입장 논문. 판결 예측 연구 대부분이 결론이 든 판결문을 입력으로 써서 정확도를 부풀렸다고 지적한다.

## 출처
- 저자·기관: Sayash Kapoor, Peter Henderson, Arvind Narayanan(Princeton University, Center for Information Technology Policy)
- 원제: Promises and pitfalls of artificial intelligence for legal applications
- 판: arXiv v1(2024-01-10). 같은 글이 Journal of Cross-disciplinary Research in Computational Law(CRCL) 2권 2호(2024-05-20, 특집 「The Future of Computational Law」)에 실렸다. https://journalcrcl.org/crcl/article/view/62 (DOI는 「pending」)(2026-12-27, 보조 에이전트가 Crossref·학회 쪽으로 확인). 호 소개는 CRCL23 심포지엄의 초청 입장 논문이라 적는다. 심사를 거쳤는지 확인하지 못해 `source_kind`는 preprint로 둔다. 노트의 주장(판결 예측 171편 가운데 12편, 누출, 평가의 어려움)은 게재판과 맞는다.
- 읽은 곳: 초록 쪽과 HTML v1 본문 전체를 원문으로 읽었다(2026-12-27).

## 핵심
1. 결론 새기(「Predicting the outcomes of court decisions」): Medvedeva와 Mcbride(2023)가 본 171편 가운데 12편(7%)만 판결을 실제로 예측했다. 나머지는 최종 판단이 든 판결문으로 결론을 「예측」해 사실상 답을 보고 맞혔다. 실제로 예측한 소수의 정확도는 훨씬 낮았다.
2. 원인으로 데이터셋을 잘 모르는 것과 결론 정보를 걸러 내지 않은 것을 든다. 완벽한 해법은 없다고 한다.
3. 다른 함정(「Hurdles in evaluating language models」): 학습 자료와 평가 자료가 겹치는 오염, 변호사시험 문제가 실제 업무를 대표하지 못하는 구성 타당도 문제, 프롬프트를 조금 바꿔도 결과가 크게 바뀌는 것.
4. 권고: 법률 전문가를 평가 설계에 넣고, 실제 쓰는 맥락에서 평가하고, 판결 예측 시스템은 결정이나 최종 권고에 쓰지 않는다. 결과가 분명하고 근거를 볼 수 있는 좁은 일(예: 서면의 오류 찾기)에 쓴다.

## 내 생각
- maat#75 시범의 입력에서 판시사항·판결요지·이유를 빼야 하는 근거다. 이 논문 기준으로는 판결문에서 뽑은 것이 들어가면 그 결과는 실력의 증거가 아니다.
- maat는 판정 결과를 사람 검토(L3)로 넘기고 확정하지 않는 쪽이라 권고와 맞는다.

## 어디에 쓸까
- CleverAIFox/maat#75(입력에서 결론 빼기)
