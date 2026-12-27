---
type: source
created: 2026-12-20
area: [quality]
subject: [ccs/computing-methodologies]
tags: []
basis: claim
source_kind: peer-reviewed
dc_type: Text
access: public
url: https://doi.org/10.18653/v1/2023.emnlp-main.398
claim: 인용이 붙은 생성 결과는 인용 재현율(주장이 인용으로 뒷받침되는가)과 인용 정밀도(각 인용이 실제로 뒷받침하는가)로 채점한다.
checked: 2026-12-20
---
# ALCE 인용 평가(Gao)

> 한 줄 요약: LLM이 인용을 달아 답할 때 그 인용의 품질을 자동으로 채점하는 첫 재현 가능한 벤치마크.

## 출처
- 저자·기관: Tianyu Gao, Howard Yen, Jiatong Yu, Danqi Chen. Princeton. EMNLP 2023 본 학회 논문집 6465~6488쪽. arXiv 2305.14627에 먼저 실렸다.
- 읽은 범위(2026-12-26): arXiv 초록. 초록은 ALCE를 LLM 인용 자동 평가의 첫 벤치마크라 부르고, 유창성·정답·인용 품질 세 축으로 잰다고 적는다.

## 핵심
1. 정답 여부와 인용 품질을 따로 잰다.
2. 인용 재현율: 출력의 주장이 인용한 문서로 전부 뒷받침되는가.
3. 인용 정밀도: 붙인 인용 하나하나가 해당 문장을 실제로 뒷받침하는가.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]
- [[AI 리뷰 층 설계]]
