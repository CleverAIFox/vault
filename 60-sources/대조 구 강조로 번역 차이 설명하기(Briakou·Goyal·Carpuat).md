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
url: https://doi.org/10.18653/v1/2023.emnlp-main.690
creator: ["Eleftheria Briakou", "Navita Goyal", "Marine Carpuat"]
claim: "두 텍스트를 비교하는 모델의 예측을 단어 정렬에 따른 구 쌍 지우기로 설명하는 대조 구 강조는 LIME·SHAP보다 사람의 근거 표시와 더 잘 맞았고, 작은 사용자 연구 두 개에서 이중 언어 작업자가 번역의 미세한 의미 차이와 부정(negation) 오역을 더 잘 찾게 했다."
checked: 2026-12-28
---
# 대조 구 강조로 번역 차이 설명하기(Briakou·Goyal·Carpuat)

> 한 줄 요약: 원문과 번역문처럼 두 입력을 비교하는 NLP 모델에 대해 '어느 차이가 예측을 설명하는가'를 구 쌍 강조로 보여 주는 방법을 내고, 자동 평가와 사용자 연구로 검증한 논문이다.

## 출처
- 서지: Eleftheria Briakou, Navita Goyal, Marine Carpuat, Explaining with Contrastive Phrasal Highlighting: A Case Study in Assisting Humans to Detect Translation Differences, Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing (EMNLP 2023), 11220–11237쪽, 2023, doi:10.18653/v1/2023.emnlp-main.690
- 읽은 곳: https://arxiv.org/pdf/2312.01582 (v1, 2023-12-04, 본문 1~7절과 Limitations·Ethics 전체. 참고문헌과 부록은 읽지 않음)

## 핵심
1. 방법(3절): 다국어 단어 임베딩으로 단어 정렬을 구하고 정렬과 일치하는 구 쌍을 뽑은 뒤, 지웠을 때 두 입력의 유사도 점수를 가장 크게 올리는 구 쌍을 강조한다. 짧은 강조를 우대하는 간결성 보상(brevity reward)을 곱한다.
2. 자동(대리) 평가(4절, 표 1): 영어-프랑스어 REFreSD의 '일부 의미 차이' 418건에서 사람 근거와의 F1이 영어 62, 프랑스어 64로 LIME(41, 40)과 SHAP(41, 39)보다 높았다. LIME과 SHAP은 무작위 강조(43, 45)보다도 낮았다.
3. 사용자 연구 I(5절): 영어-프랑스어, 영어-스페인어 각 12명(Prolific)이 편집으로 만든 미세 차이 15건을 포함한 50건을 판단했다. 강조를 본 집단이 정밀도·재현율·F1에서 더 정확했고(p=0.1), Cohen's kappa는 0.51→0.66(EN-FR), 0.33→0.52(EN-ES)로 올랐다.
4. 사용자 연구 II(6절): 포르투갈어-영어 기계 번역 40명. 강조를 본 집단은 부정 오류의 재현율(54→72)과 F1(65→78)이 유의하게 높았다(p=0.05). WMT 오류 집합과 정밀도의 향상은 유의하지 않았다.
5. 참가자 의견(5.4절, 6.3절): 강조가 유용하지만 완전히 믿을 수 없고, 거짓 양성이 많으며, 강조에만 기대면 강조되지 않은 곳의 오류를 놓칠 수 있다는 의견이 있었다.
6. 한계(Limitations): 특정 종류의 의미 차이만 다뤘고, 자원이 많은 언어 쌍에서만 평가했으며, 사용자 연구 표본이 작다.

## 주의
- 표 1의 F1 값(핵심 2)이 같은 표의 정밀도·재현율의 조화평균과 맞지 않는다(예: 영어 정밀도 58, 재현율 61에 F1 62). 원문 표 값을 그대로 옮겼으며, 쓸 때는 「확인 필요」다.
- 연구 I의 유의수준은 0.1이고 언어 쌍마다 12명이다. 대상은 법률 문서가 아니라 위키백과·FLORES·OPUS 문장이다.
- 읽은 판은 arXiv v1이며 게재판과 대조하지 않았다.

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#50, AI 의견과 사람 판단의 순서·비교 화면)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
