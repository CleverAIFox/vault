---
type: source
created: 2026-12-27
area: [quality]
subject: [ccs/computing-methodologies, local/law]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://hai.stanford.edu/policy/making-local-law-legible-llm-assisted-detection-of-discrimination
creator: ["Dan Bateyko", "Yasmine Mabene", "Derek Ouyang", "Daniel E. Ho"]
claim: 미국 지방 법규 약 900만 개 조항을 LLM 단계로 걸러 9,980개 우선 검토 후보로 줄였다. 차별 대우 조항 찾기는 재현율·정밀도 0.91이었지만, 최고 우선순위 판단은 사람과 비교해 재현율 0.89, 정밀도 0.47, 카파 0.31로 사람 검토가 필요했다.
checked: 2026-12-27
---
# 지방 법규 차별 조항 탐지(Bateyko)

> 한 줄 요약: 미국 지방 법규 전체를 LLM으로 훑어 차별 조항 후보를 고르고 사람이 검토하게 한 연구. 후보 찾기는 정확했지만 법적 판단은 사람보다 덜 믿을 만했다.

## 출처
- 저자·기관: Dan Bateyko(Cornell University), Yasmine Mabene, Derek Ouyang, Daniel E. Ho(Stanford University). Stanford RegLab와 함께.
- 자료: Stanford HAI 정책 요약 「Making Local Law Legible: LLM-Assisted Detection of Discrimination」(2026-09-08)과, 그 바탕 논문 「Hidden in Plain Text: LLM-Assisted Detection of Discriminatory Local Laws」(ICAIL 2026, 2026-06-08~12, 싱가포르). 논문 주소: https://hidden-in-plain-text.reglabapp.com/hidden-in-plain-text.pdf
- 읽은 곳: HAI 쪽 전체, 정책 요약 PDF(7쪽), 논문 PDF(11쪽)에서 뽑은 본문의 초록, 1절 기여, 4.5절 검증, 5절 발견, 5.4절을 읽었다(2026-12-27). 부록은 읽지 않았다.

## 핵심
1. 규모: 미국 인구 약 75%를 덮는 9,623개 관할, 약 30억 단어, 약 900만 조항. 법규 편찬 업체 두 곳에서 모았다.
2. 절차(논문 그림 1, HAI 쪽): Gemini-2.5-Flash가 보호 범주(인종·종교·성별 등)를 언급하는지와 다르게 대우하는지를 표시한다 → 배려·구제 목적을 걸러 낸다 → Gemini-2.5-Pro가 차별 법리의 다섯 속성으로 점수를 매긴다 → 여러 프롬프트의 일치로 우선순위를 정해 사람 검토로 보낸다. 겉으로 중립인데 효과가 차별인 법은 다루지 않는다.
3. 걸러 내기(5절): 900만여 조항 중 933,047개(9.8%)가 보호 범주를 언급, 455,673개(4.8%)가 차별 대우. 최종 9,980개가 높은 우선순위(99.9% 감소).
4. 검증(4.5절, 5.4절): 주 법률 중심의 검증 세트에서 차별 대우 조항 찾기는 재현율 0.91, 정밀도 0.91. 파이프라인 출력 306개 표본에서는 모델이 64%를 높은 우선순위로 매겼고 사람은 34%였다. 높은 우선순위 판단은 재현율 0.89(본문 5.4절 88%), 정밀도 0.47(46%), 카파 0.31.
5. 저자는 마지막 단계에서 재현율을 정밀도보다 앞세운 설계라 이 결과가 예상과 맞는다고 쓴다. 차이는 법의 모호함, 옛 용어, 정부 이익을 존중하는 정도에서 났다.

## 내 생각
- 같은 점: 지방 법규 전체를 기계로 훑고, 최종 판단은 사람에게 넘긴다(maat ADR-0006 L3). 후보를 넓게 잡고 사람이 거르는 순서다.
- 다른 점: 상위법과의 충돌이 아니라 차별 대우를 찾는다. 판정이 아니라 검토 우선순위를 낸다. 같은 법리 판단 단계에서 정밀도가 0.47이라, maat가 AI 판정만으로 확정하지 않는 쪽이 맞는다는 근거가 된다.

## 어디에 쓸까
- maat ADR-0006(사람 검토), CleverAIFox/maat#75
