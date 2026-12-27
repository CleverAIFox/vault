---
type: source
created: 2026-12-26
area: [quality]
subject: [ccs/human-centered-computing, ccs/applied-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://pmc.ncbi.nlm.nih.gov/articles/PMC3240751/
creator: ["Kate Goddard", "Abdul Roudsari", "Jeremy C Wyatt"]
claim: 74개 연구를 검토한 결과 자동화 편향은 분야를 가리지 않는 꽤 견고한 효과이고, 임상 의사결정 지원이 틀린 조언을 할 때 틀린 결정 위험이 26% 커졌으며(위험비 1.26, 95% CI 1.11~1.44, 4편 메타분석), 사용자 책임감 강조·훈련·조언의 확신도 갱신·명령 대신 정보 제시가 이를 줄인다.
checked: 2026-12-26
---
# 자동화 편향 체계적 검토(Goddard)

> 한 줄 요약: 자동화된 조언을 지나치게 따르는 자동화 편향이 얼마나 자주 일어나고, 무엇이 키우며, 무엇이 줄이는지 의료 중심으로 모은 체계적 검토다.

## 출처
- 저자: Kate Goddard, Abdul Roudsari(City University London, University of Victoria), Jeremy C Wyatt(University of Warwick)
- 원제: Automation bias: a systematic review of frequency, effect mediators, and mitigators
- 실린 곳: Journal of the American Medical Informatics Association 19(1), 121–127쪽, 2012-01. DOI 10.1136/amiajnl-2011-000089(Crossref로 확인). 2010-12 접수, 2011-05 채택.
- 읽은 곳: PubMed Central PMC3240751의 본문 전체(배경, 목표, 방법, 결과, 논의, 결론, 한계, 각주)(2026-12-26). PMC 판은 BMJ Publishing Group 저작권 표기가 있는 게재판 본문이다. 온라인 부록(검색 단계, 메타분석 대상 4편 요약, PICO 표)과 그림 2(메타분석 출력)의 내용은 읽지 못했다.

## 핵심
1. 정의: 자동화 편향은 자동화에 지나치게 기대는 경향이다. 사용자가 컴퓨터 출력을 "경계하며 정보를 찾고 처리하는 일의 어림짐작 대체물"로 받아들인다. 틀린 조언을 따르는 실행 오류(commission)와 알림이 없어 하지 않는 누락 오류(omission)로 나타난다(배경).
2. 규모: 검색으로 13,821편(중복 제거 뒤)을 찾고 74편을 넣었다. 자동화 편향은 연구 분야를 가리지 않는 꽤 견고한 효과로 보인다. 대부분의 연구는 조언이 부적절할 때조차 지원 시스템이 전체 성과를 높였다고 보고한다(결과, 논의).
3. 메타분석: 의료 분야 4편을 묶은 작은 지표성 메타분석에서 틀린 조언이 있을 때 지원 시스템 집단이 대조군보다 틀린 결정을 할 위험비가 1.26(95% CI 1.11~1.44)이었다. 저자는 "CDSS increased the risk of an incorrect decision being made by 26%"라고 쓴다. 효과는 p<0.0005, 이질성 검정은 유의하지 않았다(논의, 각주 iv).
4. 맞았던 판단을 바꾼 비율(negative consultation)은 전향 연구에서 6%~11%였다. Friedman 등은 조언 뒤 정답이 생긴 경우 12%, 정답을 버린 경우 6%로 순이득 6%였다(논의).
5. 줄이는 것: 판단에 대한 사용자 책임감(외부 조작보다 스스로 느끼는 책임감이 효과가 있었다는 연구도 있다), 훈련, 지원 시스템의 추론 과정을 알게 하기, 조언마다 갱신되는 확신도, 덜 눈에 띄는 조언 위치, 명령형 대신 상태·정보 제시(논의, 결론).

## 절별 요약
- 방법: 2009-09~2010-01에 MEDLINE/PubMed, CINAHL, PsycInfo, IEEE Xplore, Web of Science 검색. 영어만, 기간 제한 없음. PRISMA 방식. 두 검토자 일치도 87%, Cohen's kappa 0.8436.
- 분야 분포(표 1): 74편 중 의료 31(CAD 15, 기타 16), 항공 27, 일반 HCI 6, 군사 3, 기타 7.
- 키우는 것: 과제 경험 부족(다만 경험 많은 사용자도 걸린다), 자기 판단에 대한 확신이 낮을 때, 시스템에 대한 신뢰(잘못 보정된 신뢰가 가장 강한 동인일 수 있다), 과제 복잡도·업무량·시간 압박.
- 안주(complacency)와 구분: Parasuraman 등을 따라 둘을 겹치는 개념으로 본다. 안주는 여러 일을 할 때 자동화 감시에 주의를 덜 주는 것이고, 자동화 편향은 단일 과제에서도 결정 때 시스템 쪽으로 기우는 것이다. 신뢰도가 높지만 완벽하지 않은 시스템에서 안주 오류가 늘었다.
- 한계: 자동화 편향이 대개 사후 분석에서 부수적으로 보고돼 제목·초록에 드러나지 않는다. 결과가 이질적이라 메타분석은 작았다. 통제 실험이 현장 상황을 잘 반영하지 못할 수 있다.

## 내 생각
- 메타분석은 4편뿐이고 저자도 "small, indicative"라고 한다. 26%라는 수는 의료 텍스트 조언(비중단형)에 한정해 쓴다.
- "덜 눈에 띄는 조언"과 "명령 대신 정보"는 판정을 사람에게 넘길 때 AI 의견을 결론처럼 크게 쓰지 말라는 쪽으로 읽힌다. 다만 원문은 이를 소수 연구로 뒷받침한다.

## 어디에 쓸까
- [[maat 판단 보류와 재시도 정책]]: 1-2절 AI 의견과 L3 사람 검토. 틀린 AI 의견이 사람의 맞는 판단을 뒤집을 수 있다(negative consultation 6%~11%). 조언마다 확신도를 붙이는 1-2절의 "확신 정도"는 원문이 꼽은 완화책(갱신되는 확신도)과 같은 방향이다.
- [[AI 리뷰 층 설계]]: "막지 않고 알리며, 결정은 사람이 한다"는 구조에서도 사람이 LLM 판정을 그대로 따를 위험이 남는다는 근거다.
