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
url: https://arxiv.org/abs/1602.05753
creator: ["Mark A. Finlayson", "Tomaž Erjavec"]
claim: 주석 단계에는 지침 작성, 일정 일치도에 이를 때까지의 주석자 훈련, 일치도 추적, 지침 버전 관리, 여러 주석의 조정이 들어가며, MAMA 반복에서 일치도가 낮거나 범주가 빠지면 모델을 고친다.
checked: 2026-12-24
---
# 주석 작업 과정 개요(Finlayson·Erjavec)

> 한 줄 요약: MATTER를 실제 작업 단위로 풀어 쓴 핸드북 장. 주석 단계 안에서 무엇을 하고, 일치도를 언제·무엇에 대해 재야 하는지 물을 목록을 준다.

## 출처
- 저자·기관: Mark A. Finlayson, Tomaž Erjavec. Overview of Annotation Creation: Processes & Tools. arXiv 1602.05753. Pustejovsky·Ide(2016 출간 예정) Handbook of Linguistic Annotation(Springer)에 실릴 원고라고 밝힌다. 게재: Handbook of Linguistic Annotation(Springer, 2017), DOI 10.1007/978-94-024-0881-2_5. 읽은 판은 arXiv 원고다.

## 핵심
1. 주석(Annotate) 단계의 하위 작업: 지침 작성, 받아들일 만한 일치도에 이를 때까지 주석자 훈련, 일치도 추적, 지침 버전 추적, 여러 주석을 조정해 정답(gold standard) 만들기.
2. MAMA: 주석자 몇 명을 훈련해 적은 양을 달고, 직접 보거나 일치도로 검사한다. 범주가 빠졌거나 일치도가 너무 낮으면 모델을 고친다. 그 안에 지침만 더 분명하게 고쳐 쓰는 더 작은 반복이 있다.
3. 계획 때 물을 것: 어떤 일치도를 언제 재는가(계속, 묶음마다), 일치도가 주석자 훈련을 따라가는가.

## 절별 요약
- MATTER의 TT(Train, Test)를 L(Leverage, 활용)로 바꾸고, R(Revise)은 앞으로 돌아가는 화살표로 본다.
- 단계를 더한 순환: Idea → Model → Procure(자료 확보) → Annotate → Leverage → Evaluate → Distribute(배포).
- MAMA의 오류 찾기: 작은 묶음을 살펴보고, 지침을 다시 쓰거나 주석자를 다시 훈련하거나 모델을 고친다.
- 명세, 지침, 말뭉치의 버전이 함께 존재하므로 어느 주석이 어느 지침 버전으로 달렸는지 남겨야 한다.

## 내 생각
- 일치도는 "한 번 재는 수치"가 아니라 지침 버전마다, 본 주석 중에는 묶음마다 재는 것이다.
- 주석마다 코드북 버전을 기록하는 열이 필요하다.

## 어디에 쓸까
- [[라벨링 작업 순서]]
- [[주석 체계 설계 MATTER(Pustejovsky·Bunt·Zaenen)]]
