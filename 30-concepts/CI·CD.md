---
type: concept
created: 2026-12-27
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["CI/CD", "지속적 통합·지속적 전달", "지속적 통합", "지속적 전달"]
en_label: "CI/CD"
definition: "변경을 적어도 하루에 한 번 공동 코드베이스에 합쳐 자동으로 빌드·시험하고(CI), 그 결과를 언제든 운영에 내보낼 수 있는 상태로 지키는(CD) DevOps의 실무."
scope_note: "CD는 보통 지속적 전달을 뜻한다. 모든 변경이 자동으로 운영에 나가는 지속적 배포와 구별한다."
no_broader: "정의가 「DevOps의 실무」라 하나, 노트가 이미 지속적 통합은 DevOps 밖(XP, Fowler)에도 있어 부분 관계로 두지 않는다고 정했다(vault#214). 「실무(practice)」에 해당하는 노트도 없다."
related: ["[[상태 검사]]", "[[워크플로(GitHub Actions)]]", "[[MLOps]]", "[[DevOps]]"]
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

## 관계
- 관련: [[DevOps]]. 자료: Leite는 지속적 통합을 DevOps의 전달 개념 가운데 하나로 든다. 지속적 통합은 DevOps 밖(XP, Fowler)에도 있어 부분 관계로 두지 않는다(vault#214 관계 표본 검사에서 고침)
- 관련: [[MLOps]]. 자료: MLOps 정의가 CI/CD 자동화를 원칙으로 둔다(기존 관계)
- 관련: [[상태 검사]]. 자료: GitHub 용어집이 상태 검사의 예로 지속적 통합 빌드를 든다
- 관련: [[워크플로(GitHub Actions)]]. 정의 견줌: 워크플로는 설정할 수 있는 자동 과정이고, CI·CD의 자동 빌드·시험을 돌리는 데 쓴다. GitHub 문서의 CI/CD 표현은 이번에 확인하지 않아 정의 견줌으로 둔다
- 상위 없음: 정의가 「DevOps의 실무」라 하나, 노트가 이미 지속적 통합은 DevOps 밖(XP, Fowler)에도 있어 부분 관계로 두지 않는다고 정했다(vault#214). 「실무(practice)」에 해당하는 노트도 없다.

## 관련
- [[DevOps]], [[MLOps]]

## 키워드 출처
- vault#36 교안 키워드 `continuous-integration`. 이 노트와 같은 개념이라 별명으로 더했다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
- vault#36 교안 키워드 `continuous-delivery`. 이 노트와 같은 개념이라 별명으로 더했다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
