---
type: source
created: 2026-12-30
area: [quality, methods]
subject: [ccs/computing-methodologies, ccs/applied-computing]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://doi.org/10.1016/j.jbi.2018.02.010
creator: ["Muhammad F. Amith", "Zhe He", "Jiang Bian", "Juan Antonio Lossio-Ventura", "Cui Tao"]
claim: 생의학 온톨로지의 품질 보증 방법은 흔히 전문가가 가린 사례·대조 표본을 검토해 평가하고 정밀도만 재며, 정답 온톨로지가 없어 재현율은 재지 못하며, 이를 평가하는 체계적 방법이 부족하다.
checked: 2026-12-30
---
# 생의학 온톨로지 평가 관행의 빈틈(Amith)

> 한 줄 요약: 온톨로지 평가 분류 네 가지를 하나의 분류로 묶고, BioPortal 온톨로지 200개의 첫 발표 논문을 살펴 15개만 평가를 적었음을 보이고, 2009~2017년의 생의학 온톨로지 품질 보증(OQA) 방법을 정리한 리뷰 논문이다.

## 출처
- 원제: Assessing the practice of biomedical ontology evaluation: Gaps and opportunities
- 저자·기관: Muhammad F. Amith, Cui Tao(University of Texas Health Science Center at Houston), Zhe He(Florida State University), Jiang Bian, Juan Antonio Lossio-Ventura(University of Florida)
- 판/날짜: Journal of Biomedical Informatics 80권, 1~13쪽, 2018년 4월. PMID 29462669, PMCID PMC5882531.
- 읽은 곳: PMC의 저자 원고(NIH author manuscript) 전문을 NCBI E-utilities efetch(https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=5882531&retmode=xml)로 읽었다. 1~6절 본문 전체, 표와 그림은 본문의 설명만 읽었다(2026-12-30 읽음). 출판사 최종판과 문구가 다를 수 있다(확인 필요).
- 읽지 못한 곳: Europe PMC REST 전문 XML(https://www.ebi.ac.uk/europepmc/webservices/rest/PMC5882531/fullTextXML)은 두 번 모두 HTTP 500, Europe PMC PDF(https://europepmc.org/articles/PMC5882531?pdf=render)는 HTTP 403(자동화 확인 쪽)이었다. 이 논문은 Europe PMC 오픈 액세스 묶음이 아니라 「무료 열람」이라 전문 XML API가 주지 않는 것으로 보인다(확인 필요).
- 종류: 심사 받은 논문(학술지 리뷰와 표본 조사). 더 좋은 자료: 이 리뷰가 바탕으로 삼은 Zhu 외 2009의 감사(auditing) 방법 리뷰와 Brank 외의 분류 원 논문은 읽지 않았다.

## 핵심
1. 온톨로지 평가는 평가 기준에 비춰 온톨로지의 품질이나 정확성을 정하는 과정이다. Brank 외는 정답 온톨로지와 견주기, 응용에 써 보고 결과 보기, 자료(문서 모음)와 견주어 포괄 범위 보기, 전문가가 정한 기준으로 손으로 검토하기의 넷으로 나눈다(1.1절).
2. 검증(verification)은 온톨로지를 바르게 지었는지(내재적), 확인(validation)은 바른 온톨로지를 지었는지(외재적)를 본다(1.2절, 2절, Gómez-Pérez와 Vrandečić을 따름).
3. 생의학에서는 평가를 흔히 품질 보증(QA)이라 부르고, 제3자가 하면 감사(auditing)라 부른다. 감사는 주로 첫 공개 뒤에 하고, 결과를 개발자에게 넘겨 다음 판에 넣을지 개발자가 정한다(1.2절, 그림 2).
4. 표본: 2015년 9월 BioPortal 온톨로지 547개 가운데 인기도로 200개를 골라, 각 온톨로지를 처음 소개한 논문을 PubMed와 Google Scholar에서 찾아 평가 방법을 손으로 기록했다(3.1절). 무작위 표본이 아니다.
5. 200개 가운데 15개만 첫 발표 논문에 평가를 적었다(3.1절, 표 3). 그 15개 가운데 OBO Foundry 온톨로지는 1개였다(3.1절).
6. 15개 가운데 53.3%가 정보나 형식 언어의 정확성을 평가했고, 응용 목적으로 평가한 것이 46.7%였다. 정답 온톨로지와 견준 것은 2개뿐이었다(3.2절, 표 4).
7. 구조 기반 OQA의 예: FMA의 subclass, part_of, branch_of, tributary_of 관계를 살펴, 틀렸을 수 있는 관계를 순환, 상호 배타, 중복, 불일치, 누락의 다섯 범주로 나눴다(4절 Structure-based, Gu 외). 같은 두 개념이 is-a와 part-of로 동시에 이어진 경우를 이상으로 잡는 방법도 있다(같은 곳, Zhang 외).
8. 크라우드소싱 OQA의 예: 두 개념의 정의를 함께 보이고 「A는 B의 한 종류다」 같은 참·거짓 질문을 물어 SNOMED CT의 틀린 위계 관계를 찾았다. 군중의 판정이 전문가의 발견과 맞은 정확도는 자격 유형(생물학, 의학, 종양학, 없음)에 따라 61.3%~70.8%였다(4절 Crowdsourcing-based, Mortensen 외).
9. 교차 검증 OQA의 예: 오류 가능성이 높은 작은 묶음을 전문가가 검토했고, 그 묶음은 대조 표본보다 통계적으로 유의하게 오류가 많았다(4절 Cross-validation, Gu 외). 혼합 방법 하나는 작은 부분 그래프의 무작위 표본을 손으로 검토해 효과를 보였다(4절 Hybrid, Cui 외).
10. 최근 OQA 방법은 대부분 크게 자동화되어 있고 내용 정확성(모델링 오류와 불일치 찾기)에 집중한다. 목적 적합성은 내용 품질이 좋으면 따라온다고 가정한다(5.1절).
11. OQA 방법의 평가는 흔히 전문가가 알고리즘이 찾은 오류 후보의 표본을 손으로 검토한다. 많은 경우 전문가에게 「blind samples of case and control」을 주어, 방법이 무작위 표본보다 오류가 많은 표본을 내는지 보인다(5.2절).
12. 가리기가 늘 되지는 않는다. 개념에 붙은 의미 유형을 알아야 판정할 수 있는 경우에는 사례와 대조를 가릴 수 없어 평가가 치우칠 수 있고, 수동 평가의 치우침을 줄일 체계적 방법이 필요하다(5.2절, He 외의 예).
13. 생의학에는 정답 온톨로지가 사실상 없어서 OQA 방법은 전문가가 정밀도로만 평가하고 재현율은 평가하지 않는다. 품질 높은 온톨로지의 누적 변경을 부분 대리 정답으로 쓸 수 있다고 적는다(5.2절).
14. 한계: 표본이 전체 686개의 29%이고, 첫 발표 논문의 평가만 셌으며, 생의학 밖의 온톨로지로 일반화하기 어렵다(5.3절).
15. 이 논문에는 판정자 사이 일치율이나 같은 판정자의 반복 일치율 수치가 나오지 않고, 판정자를 시험하려고 일부러 오류를 넣는 방법도 나오지 않는다.

## 내 생각
- 핵심 11~13은 「진짜와 가짜를 판정자에게 숨긴다」와 「틀린 것을 잡은 비율을 따로 잰다」의 바탕이 된다. 이 분야는 사례·대조를 가려 전문가에게 보이는 관행이 있지만, 정답이 없어 재현율(틀린 것을 얼마나 잡나)을 재지 못한다. 틀린 줄 아는 가짜 관계를 섞으면 그 빈틈을 메울 수 있다. 이 연결은 내 추론이고 논문이 제안한 것이 아니다.
- 핵심 8은 정의를 옆에 보이고 참·거짓을 묻는 화면이 실제로 쓰였다는 예이고, 비전문 판정자의 일치가 70% 안팎에 머물 수 있다는 경고다. 판정자에게 통과 기준을 두는 근거로 쓸 수 있다. 다만 원 연구(Mortensen 외)의 표본 크기와 정확도 정의는 이 리뷰에 없어 원 논문을 읽기 전까지 「확인 필요」다.
- 핵심 12는 판정자가 관계 종류를 보아야 하는 이 vault의 판정에도 해당한다. 가짜를 만들 때 관계 종류만으로 가짜가 드러나지 않게 해야 한다.

## 어디에 쓸까
- [[시험 재설계(네 층)]] 2층: 가짜를 숨긴 판정(핵심 11, 12)과 틀린 것 잡은 비율을 따로 재는 까닭(핵심 13), 판정자 통과 기준(핵심 8)의 근거.
- [[Gene Ontology 평가 리뷰(Pitarch)]]: 그 리뷰가 토론에서 인용한 200개 중 15개 결과의 원자료.
