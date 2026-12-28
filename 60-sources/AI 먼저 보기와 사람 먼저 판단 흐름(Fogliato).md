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
url: https://doi.org/10.1145/3531146.3533193
creator: ["Riccardo Fogliato", "Shreya Chappidi", "Matthew Lungren", "Michael Fitzke", "Mark Parkinson", "Diane Wilson", "Paul Fisher", "Eric Horvitz", "Kori Inkpen", "Besmira Nushi"]
claim: "수의 영상의학 전문의 19명 실험에서 AI 추론을 처음부터 함께 보인 1단계 흐름은 먼저 잠정 진단을 낸 뒤 AI를 보인 2단계 흐름보다 AI 표시와의 일치가 높았고(91% 대 89%) AI가 틀린 경우에도 더 따랐으며, 2단계 흐름 참가자는 잠정 진단을 거의 고치지 않았고 AI를 덜 유용하다고 평가했으나 걸린 시간은 두 흐름이 비슷했다."
checked: 2026-12-28
---
# AI 먼저 보기와 사람 먼저 판단 흐름(Fogliato)

> 한 줄 요약: AI 추론을 판단 전에 보일지 잠정 판단 뒤에 보일지가 전문가(수의 영상의학 전문의)의 진단, 일치도, 시간, 유용성 평가에 미치는 영향을 본 사용자 연구다.

## 출처
- 서지: Riccardo Fogliato, Shreya Chappidi, Matthew Lungren, Michael Fitzke, Mark Parkinson, Diane Wilson, Paul Fisher, Eric Horvitz, Kori Inkpen, Besmira Nushi, Who Goes First? Influences of Human-AI Workflow on Decision Making in Clinical Imaging, Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency (FAccT '22), 19쪽, 2022, doi:10.1145/3531146.3533193
- 저자 순서와 쪽: 이 노트는 읽은 arXiv 판 PDF의 순서를 따랐다. Crossref는 Fisher, Wilson, Fitzke, Parkinson 순으로 적고 쪽을 1362–1374로 준다.
- 읽은 곳: https://arxiv.org/pdf/2205.09696 (v1, 2022-05-19, 19쪽, 본문 1~6절 전체, 참고문헌은 읽지 않음)

## 핵심
1. 설계(3.1~3.2절): 개 X선 사진 40장, 소견 33개를 진단하게 했다. 1단계 흐름은 사진과 AI 확신도·표시를 함께 보였고, 2단계 흐름은 잠정 진단을 낸 뒤 AI를 보이고 고칠 수 있게 했다. 피험자 간 설계이며 1단계 11명, 2단계 8명이 끝까지 했다(3.2절).
2. 일치(4.1절, 결과 1): 최종 진단과 AI 표시의 일치는 1단계 91%, 2단계 89%였고(p=0.04), AI 확신도 0.6 경계의 불연속 추정치는 0.24 대 0.11이었다(p<0.01). 저자는 이를 1단계 흐름의 닻 내림 효과로 해석하며, 효과는 주로 위급하지 않은 소견에서 나왔다.
3. 고치기(4.1절): 2단계 흐름 참가자는 평가한 소견 10560개 가운데 70개만 고쳤다. 잠정 진단이 AI 표시와 다른 소견의 5%다.
4. 성능(4.2절, 표 1): AI가 대부분 지표에서 참가자보다 나았다. 1단계 흐름은 AI가 맞을 때 더 낫고 AI가 틀릴 때 더 못해, 전체로는 2단계보다 근소하게만 나았다.
5. 시간과 인식(4.4~4.5절): 사진 한 장당 시간의 중앙값은 2단계 152초, 1단계 139초로 차이가 없었다. AI가 유용했다고 답한 사진 비율은 1단계 36%, 2단계 17%였고(p=0.11), 속도 향상 평가는 4.2 대 2.5였다(p=0.05).
6. 한계(5절): 임상 배경 정보 없이 사진 한 장만 보였고, 결정이 실제 치료에 영향을 주지 않았으며, 사전 검정력은 약 60%로 추정했다(3.3절). 위급도·난이도 분류에 따른 분석은 사후 분석이다(3.3절).

## 주의
- 원문 안 수치는 유의수준 0.1 기준이고(3.3절), 끝까지 한 참가자는 19명이다.
- ACM 게재판과 글자 단위로 대조하지 않았다.

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#50, AI 의견과 사람 판단의 순서·비교 화면)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
