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
url: https://doi.org/10.1109/TVCG.2020.3030419
creator: ["Sehi L'Yi", "Jaemin Jo", "Jinwook Seo"]
claim: "Gleicher 외(2011)를 인용한 논문 등 127편(정량 사용자 연구 15편 포함)을 검토한 결과, 저자들은 병치(juxtaposition)를 차트 단위와 항목 단위로 나누는 분류를 제안하고, 국소 비교에는 차트 단위 병치를 피하라는 것을 포함한 지침 7개를 내놓았다."
checked: 2026-12-28
---
# 비교 배치 다시 보기(L'Yi·Jo·Seo)

> 한 줄 요약: Gleicher 외의 세 비교 배치(병치, 중첩, 관계를 직접 그리기)를 쓴 연구 127편을 체계적으로 검토해 용어를 정리하고 사용자 연구 결과를 모아 지침 7개를 낸 문헌 검토다.

## 출처
- 서지: Sehi L'Yi, Jaemin Jo, Jinwook Seo, Comparative Layouts Revisited: Design Space, Guidelines, and Future Directions, IEEE Transactions on Visualization and Computer Graphics 27(2), 1525–1535쪽, 2021-02 (IEEE VIS/InfoVis 2020 발표), doi:10.1109/TVCG.2020.3030419
- 읽은 곳: https://arxiv.org/pdf/2009.00192 (v1, 2020-09-01, 저자 제출본, 본문 1~6절 전체. 참고문헌은 읽지 않음)

## 핵심
1. 방법(3.1절): Google Scholar에서 Gleicher 외를 인용한 논문 401편(2020-03-11까지)을 걸러 일반 논문 112편을 얻었고, 정량 연구는 Gleicher 외가 검토한 110편과 최근 10년의 CHI·InfoVis 논문을 더 뒤져 15편을 모았다.
2. 분류(4.3절): 세 배치를 차트 단위 병치, 항목 단위 병치(예: 묶은 막대 차트), 애니메이션 전환, 중첩, 관계 직접 그리기(explicit-encoding)의 다섯 범주와 혼합 배치로 나눈다. 같은 배치를 논문마다 다르게 부른 사례가 있었다(4.2절. 예: 묶은 막대 차트를 Srinivasan 외는 병치, Ondov 외는 중첩으로 봄).
3. 사용 빈도(4절): 예시 245개 가운데 병치 106, 중첩 39, 관계 직접 그리기 38, 혼합 55였고, 절반 넘게(57.4%) 두 개만 비교했다.
4. 지침(5.2절): (1) 국소 비교에는 차트 단위 병치를 피한다. (2) 피할 수 없으면 기준점(landmark)을 준다. (3) 중첩에서는 비교 대상을 정렬한다. (4) 중첩에서 색을 섞지 않는다. (5) 관계 직접 그리기만 쓰지 않는다. (6) 꼭 써야 하면 혼합 배치를 쓴다. (7) 차이가 클 때는 애니메이션을 삼간다.
5. 상충(5.1절): 확장성은 관계 직접 그리기가 가장 낫고, 친숙함과 비교 밖 과제 지원은 차트 단위 병치가 가장 낫다고 정리한다.
6. 한계(5.4절): Gleicher 외를 인용한 논문만 대상으로 삼아 그 밖의 연구, 특히 애니메이션 전환 연구가 빠졌을 수 있다고 적는다.

## 주의
- 대상은 차트 비교이며 텍스트 비교는 다루지 않는다.
- 지침의 근거인 정량 연구는 15편이다(3.1절).
- 읽은 판은 arXiv 제출본이며 게재판과 대조하지 않았다.

## 어디에 쓸까
- maat 조사(CleverAIFox/maat#50, AI 의견과 사람 판단의 순서·비교 화면)의 근거. 노트를 쓰게 한 이슈는 vault#223이다.
