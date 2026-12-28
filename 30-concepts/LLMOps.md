---
type: concept
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
alt_labels: [대규모 언어 모델 운영]
en_label: LLMOps
definition: 대규모 언어 모델의 배포, 데이터 관리, 학습·미세조정, 감시·평가를 다루는 MLOps의 한 종류.
scope_note: 심사 받은 학술지·주 학회의 정의를 찾지 못해(vault#181) 회사 소개 쪽(Google Cloud)에 기댄다. 출처(Google Cloud)는 지시문 관리와 기준 자료 재평가를 들지 않는다. 그 둘을 여기에 넣는 것은 이 노트의 분류다.
broader_generic: ["[[MLOps]]"]
related: ["[[골든셋]]"]
derives_from: ["[[LLMOps란(Google Cloud)]]"]
---
# LLMOps

> 한 줄 요약: LLM을 쓰는 시스템의 운영이다. MLOps의 한 갈래로, 모델이나 지시문이 바뀔 때 다시 재는 일이 크다.

## 정의
- Google Cloud는 LLMOps를 LLM을 관리하고 운영하는 실무와 과정으로 정의하고, LLM에 고유한 문제를 다루는 MLOps의 특화된 부분집합으로 둔다([[LLMOps란(Google Cloud)]]).
- 하는 일로 배포와 유지, 데이터 관리, 학습과 미세조정, 감시와 평가, 보안과 규정 준수를 든다([[LLMOps란(Google Cloud)]]).

## 예시
이 분류는 이 노트의 것이다. 출처는 지시문 관리와 기준 자료로 다시 재기를 들지 않지만, 둘 다 LLM 운영에서 바뀐 것을 재는 일이라 여기에 넣는다.
- maat: 매일 [[골든셋]]으로 판정자를 다시 재고 틀리면 그날 결과를 격리하는 것, 모델·지시문 판이 바뀌면 봉인을 풀고 다시 판정하는 것(maat ADR-0012).
- Ptah: 골든셋으로 판정자를 다시 재는 일, 규칙이나 지시문의 판 번호를 올리면 전곡을 다시 처리하는 일(Ptah PROJECT.md).

## 관계
- 상위(종류): [[MLOps]]. 자료: LLMOps를 「MLOps의 한 종류」로 정의한다(기존 관계)
- 관련: [[골든셋]]. 자료: LLMOps 노트가 maat와 Ptah가 골든셋으로 판정자를 다시 잰다고 적는다(기존 관계)

## 관련
- [[MLOps]], [[DevOps]], [[골든셋]]
