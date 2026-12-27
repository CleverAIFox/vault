---
type: concept
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
alt_labels: ["CI/CD", "지속적 통합·지속적 전달"]
en_label: CI/CD
definition: 변경을 적어도 하루에 한 번 공동 코드베이스에 합쳐 자동으로 빌드·시험하고(CI), 그 결과를 언제든 운영에 내보낼 수 있는 상태로 지키는(CD) DevOps의 실무.
scope_note: CD는 보통 지속적 전달을 뜻한다. 모든 변경이 자동으로 운영에 나가는 지속적 배포와 구별한다.
broader_generic: []
broader_partitive: ["[[DevOps]]"]
broader_instantial: []
related: []
prerequisites: []
derives_from: ["[[지속적 통합(Fowler)]]", "[[지속적 전달(Fowler)]]", "[[DevOps 개념과 과제 조사(Leite)]]"]
---
# CI·CD

> 한 줄 요약: 자주 합치고 매번 자동으로 시험하는 것(CI), 그 결과를 늘 내보낼 수 있게 지키는 것(CD)이다.

## 정의
- 지속적 통합(CI): 팀의 각자가 적어도 하루에 한 번 변경을 공동 코드베이스에 합치고, 합칠 때마다 시험을 포함한 자동 빌드로 확인하는 실무([[지속적 통합(Fowler)]]).
- 지속적 전달(CD): 소프트웨어를 언제든 운영에 내보낼 수 있게 만드는 규율. CI 위에서 운영 배포의 마지막 단계를 다룬다([[지속적 전달(Fowler)]]).
- 지속적 배포: 모든 변경이 자동으로 운영에 나간다. 지속적 전달이 먼저 있어야 한다([[지속적 전달(Fowler)]]).
- Leite 외는 지속적 통합과 배포 파이프라인을 DevOps의 전달 개념으로 든다([[DevOps 개념과 과제 조사(Leite)]]).

## 예시
이 분류는 이 노트의 것이다.
- maat: PR마다 도는 검사와 통합 시험(`.github/workflows/integration.yml`), 필수 검사를 통과하면 자동 병합. 운영에 내보내는 배포는 없다(로컬 맥에서만 돈다, maat ADR-0013). 그래서 CI는 있고 CD는 아직 없다.
- Ptah: PR마다 시험, 골든셋의 띄어쓰기, DB 복구를 돌리고 실패하면 막는다(Ptah PROJECT.md).

## 헷갈리는 것·비교
- 지속적 전달과 지속적 배포는 다르다. 전달은 「언제든 내보낼 수 있다」, 배포는 「매번 내보낸다」.

## 관련
- [[DevOps]], [[MLOps]]
