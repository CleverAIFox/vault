---
type: concept
created: 2026-12-27
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["데브옵스"]
en_label: "DevOps"
definition: "새 소프트웨어 판의 지속적 전달을 자동화하면서 그 정확성과 신뢰성을 보장하려는, 조직 안의 협업적·다분야 노력."
scope_note: "특정 도구나 직무 이름이 아니다. ML 시스템에 넓힌 것은 MLOps다."
no_broader: "상위가 될 개념 노트가 없음: 정의의 상위어 「협업적·다분야 노력」에 해당하는 노트가 없다."
related: ["[[CI·CD]]"]
derives_from: ["[[DevOps 개념과 과제 조사(Leite)]]", "[[SWEBOK v4.0a]]"]
---
# DevOps

> 한 줄 요약: 개발과 운영이 함께 새 판을 자동으로, 믿을 수 있게 내보내는 일하는 방식이다. CI·CD는 그 실무의 하나다.

## 정의
- Leite 외(ACM Computing Surveys 2019)는 문헌에서 많이 인용된 정의들을 합쳐, DevOps를 새 소프트웨어 판의 지속적 전달을 자동화하면서 그 정확성과 신뢰성을 보장하려는 조직 안의 협업적·다분야 노력으로 정의한다([[DevOps 개념과 과제 조사(Leite)]]).
- SWEBOK v4.0a는 DevOps를 6장 운영과 8장 형상 관리에서 다룬다([[SWEBOK v4.0a]], [[06 운영]]).

## 무엇이 드나
- 개념: 사람(문화, 협업, 사일로 허물기), 전달(배포 파이프라인, 버전 관리, 시험 자동화, [[CI·CD]]), 실행 환경(코드형 인프라, 컨테이너, 모니터링)([[DevOps 개념과 과제 조사(Leite)]]).
- 포함 관계: [[CI·CD]]는 DevOps의 한 부분이다. [[MLOps]]는 DevOps 원칙을 ML에 가져온 것이고, [[LLMOps]]는 MLOps의 부분집합이다.

## 예시
이 분류는 이 노트의 것이고, 각 저장소의 ADR이 쓴 이름이 아니다.
- maat: 소비자 오류 처리와 DLQ(maat ADR-0006), `just secret`으로 값을 주입하는 로컬 Compose 운영(maat ADR-0013, maat PROJECT.md)이 운영 쪽이다.
- Ptah: 포맷 뒤 한 명령 복구(`just up`, Ptah ADR-0005)가 운영 쪽이다.

## 관계
- 이것을 먼저 알아야 하는 것: [[MLOps]]. 자료: MLOps를 소프트웨어 공학(특히 DevOps)을 함께 쓰는 실무로 정의한다(기존 관계)
- 관련: [[CI·CD]]. 자료: Leite는 지속적 통합을 DevOps의 전달 개념 가운데 하나로 든다. 지속적 통합은 DevOps 밖(XP, Fowler)에도 있어 부분 관계로 두지 않는다(vault#214 관계 표본 검사에서 고침)
- 상위 없음: 상위가 될 개념 노트가 없음: 정의의 상위어 「협업적·다분야 노력」에 해당하는 노트가 없다.

## 관련
- [[CI·CD]], [[MLOps]], [[LLMOps]], [[06 운영]]

## 키워드 출처
- vault#36 교안 키워드 `devops`. 이 노트와 같은 개념이라 별명으로 더했다. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
