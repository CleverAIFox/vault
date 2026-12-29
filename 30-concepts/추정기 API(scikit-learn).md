---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/software-and-its-engineering", "ccs/computing-methodologies"]
tags: []
alt_labels: ["scikit-learn API", "estimator API"]
en_label: "API (scikit-learn)"
definition: "scikit-learn에 구현된 추정기의 구체적인 인터페이스와, 용어집과 기여자 문서가 설명하는 추정기 유형 전반의 일반화된 관례를 함께 가리키는 scikit-learn의 API다."
scope_note: "용어집은 이름이 밑줄(_)로 시작하는 식별자 없이 접근할 수 있는 것을 공개 API로 보고, 밑줄로 시작하는 비공개 API는 안정성을 보장하지 않는다고 적는다."
broader_instantial: ["[[API]]"]
related: ["[[파이프라인(scikit-learn)]]"]
derives_from: ["[[scikit-learn 용어집(scikit-learn)]]"]
---
# 추정기 API(scikit-learn)

> 한 줄 요약: scikit-learn 추정기가 따르는 인터페이스와 관례다.

## 정의
- scikit-learn에 구현된 추정기의 구체적인 인터페이스와, 용어집과 기여자 문서가 설명하는 추정기 유형 전반의 일반화된 관례를 함께 가리키는 scikit-learn의 API다. [[scikit-learn 용어집(scikit-learn)]]의 「API」 항목을 우리말로 옮겼다(https://scikit-learn.org/stable/glossary.html#term-API).

## 헷갈리는 것·비교
- 용어집은 이름이 밑줄(_)로 시작하는 식별자 없이 접근할 수 있는 것을 공개 API로 보고, 밑줄로 시작하는 비공개 API는 안정성을 보장하지 않는다고 적는다.

## 관계
- 관련: [[파이프라인(scikit-learn)]]. 정의 견줌: 파이프라인은 추정기 인터페이스를 따르는 여러 추정기를 이어 하나의 추정기로 다룬다.
- 상위(사례): [[API]]. 정의 견줌: 정의가 「…scikit-learn의 API다」로 끝나고, scikit-learn이 정한 API 하나를 가리키므로 API 부류의 사례다.

## 키워드 출처
- vault#36 교안 키워드 `estimator-api`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
