---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/computing-methodologies"]
tags: []
alt_labels: ["Pipeline"]
en_label: "Pipeline"
definition: "여러 추정기를 하나로 잇는 scikit-learn 도구로, 특성 선택·정규화·분류처럼 데이터 처리에 정해진 단계 순서가 있을 때 쓴다."
scope_note: "scikit-learn의 Pipeline 클래스를 가리킨다. 마지막 단계를 뺀 모든 추정기는 변환기여야 한다."
no_broader: "정의의 상위어 「scikit-learn 도구」는 클래스를 가리키는 말로, vault 소프트웨어 도구(프로그램을 개발·시험하는 컴퓨터 프로그램)와 뜻이 달라 잇지 않았다."
related: ["[[추정기 API(scikit-learn)]]", "[[그리드 서치]]", "[[k-겹 교차검증]]"]
derives_from: ["[[scikit-learn 사용자 안내서(scikit-learn)]]"]
---
# 파이프라인(scikit-learn)

> 한 줄 요약: 여러 처리 단계를 이어 한 추정기로 묶는 도구다.

## 정의
- 여러 추정기를 하나로 잇는 scikit-learn 도구로, 특성 선택·정규화·분류처럼 데이터 처리에 정해진 단계 순서가 있을 때 쓴다. [[scikit-learn 사용자 안내서(scikit-learn)]]의 「8.1.1. Pipeline: chaining estimators」 항목을 우리말로 옮겼다(https://scikit-learn.org/stable/modules/compose.html#pipeline).

## 헷갈리는 것·비교
- scikit-learn의 Pipeline 클래스를 가리킨다. 마지막 단계를 뺀 모든 추정기는 변환기여야 한다.
- Google 머신러닝 용어집의 pipeline은 데이터 수집, 훈련 데이터 파일 작성, 모델 훈련, 운영 환경으로 내보내기를 포함하는 기계학습 알고리즘 주변의 기반 구조를 뜻해 이 개념과 다르다.

## 관계
- 관련: [[k-겹 교차검증]]. 자료: 자료는 파이프라인이 교차검증에서 테스트 데이터의 통계가 훈련된 모델로 새는 것을 막는다고 적는다(Safety).
- 관련: [[그리드 서치]]. 자료: 자료는 파이프라인 안 모든 추정기의 매개변수를 한꺼번에 그리드 서치할 수 있다고 적는다(Joint parameter selection).
- 관련: [[추정기 API(scikit-learn)]]. 정의 견줌: 파이프라인은 추정기 인터페이스를 따르는 여러 추정기를 이어 하나의 추정기로 다룬다.
- 상위 없음: 정의의 상위어 「scikit-learn 도구」는 클래스를 가리키는 말로, vault 소프트웨어 도구(프로그램을 개발·시험하는 컴퓨터 프로그램)와 뜻이 달라 잇지 않았다.

## 키워드 출처
- vault#36 교안 키워드 `ml-pipeline`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
