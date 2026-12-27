---
type: source
created: 2026-12-24
area: [methods, process]
subject: [ccs/computing-methodologies]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: peer-reviewed
url: https://let.uvt.nl/general/people/bunt/docs/AnnotationHandbookChapter2.pdf
creator: ["James Pustejovsky", "Harry Bunt", "Annie Zaenen"]
claim: 주석 체계는 MATTER 순환(Model, Annotate, Train, Test, Evaluate, Revise)으로 만들고, 그 앞단에서는 작은 표본으로 모델과 지침을 고치는 MAMA 반복을 여러 번 돈다. 주석자가 정확히 달기 어려운 범주는 체계에서 뺀다.
checked: 2026-12-24
---
# 주석 체계 설계 MATTER(Pustejovsky·Bunt·Zaenen)

> 한 줄 요약: MATTER를 만든 사람이 공저한 핸드북 장. 주석 체계를 한 번에 정하지 않고, 작은 표본으로 달아 보고 고치는 반복(MAMA)을 거쳐 굳힌다.

## 출처
- 저자·기관: James Pustejovsky(Brandeis University), Harry Bunt(Tilburg University), Annie Zaenen(CSLI, Stanford). Designing Annotation Schemes: From Theory to Model. Handbook of Linguistic Annotation(Pustejovsky·Ide 편, Springer, 2017)의 한 장. DOI 10.1007/978-94-024-0881-2_2.
- PDF에는 책 서지와 쪽 번호가 없다. [[주석 작업 과정 개요(Finlayson·Erjavec)]]가 같은 핸드북을 "2016 출간 예정"으로 인용한다. 실제 출간 연도와 쪽은 **확인 필요**.
- MATTER의 원래 출처는 Pustejovsky & Stubbs, Natural Language Annotation for Machine Learning(O'Reilly, 2012)이다. 이 장은 그 책을 인용한다. 책은 자동 접속이 막혀 확인하지 못했다.

## 핵심
1. §2.1 MATTER: Model(현상 모델), Annotate(주석), Train(학습), Test(시험), Evaluate(평가), Revise(수정). Revise는 "주석을 더 튼튼하고 믿을 만하게 하려고 모델, 주석 명세, 알고리즘을 다시 본다".
2. MAMA(Model-Annotate-Model-Annotate) 단계: 모델을 제안하고, 작은 표본에 달아 보고, 평가하고, 고친다. 그림 2의 하위 순환은 "모델과 지침 → 주석 → 평가 → 수정"이다.
3. §2.2 CASCADES: 개념 분석 → 추상 구문 → 의미 → 구체 구문의 순서로 체계를 설계하고, 단계 사이에 되먹임 고리를 둔다.

## 절별 요약
- §5 TimeML 사례: 개발자들이 MAMA로 초기 제안을 작은 주석 실험으로 시험했다.
- §5.2.1: 다른 자원(PropBank 등)에 이미 있는 사건 참여자는 주석에서 빼 주석자의 인지 부담을 줄였다. 법조동사·부정에 붙는 SLINK는 정확히 달기 어려워 뺐다.
- ISO-TimeML은 주석자가 어려워한 MAKEINSTANCE 태그를 없앴다.
- 이 장은 일치도를 언제 재는지 구체적으로 정하지 않는다.

## 내 생각
- "어려운 범주는 지침을 더 쓰기보다 빼거나 합친다"는 선택지가 있다는 것이 쓸모 있다. maat 코드 가운데 일치가 계속 낮은 코드는 정의를 고치거나 합칠 후보다.
- 일치도 측정 시점은 이 장이 아니라 [[주석 작업 과정 개요(Finlayson·Erjavec)]]와 [[내용분석 신뢰도 오해와 권고(Krippendorff)]]로 보충한다.

## 어디에 쓸까
- [[라벨링 작업 순서]]
