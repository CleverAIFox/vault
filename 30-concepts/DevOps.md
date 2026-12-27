---
type: concept
created: 2026-12-27
area: [operations]
subject: [ccs/software-and-its-engineering]
tags: []
alt_labels: [데브옵스]
en_label: DevOps
definition: 애플리케이션과 서비스를 빠르게 내놓는 능력을 높이려고 개발과 운영을 한 흐름으로 묶는 문화·실무·도구의 조합.
scope_note: 특정 도구나 직무 이름이 아니다. ML 시스템에 넓힌 것은 MLOps다.
broader_generic: []
broader_partitive: []
broader_instantial: []
related: ["[[MLOps]]"]
prerequisites: []
derives_from: ["[[DevOps란(AWS)]]", "[[SWEBOK v4.0a]]"]
---
# DevOps

> 한 줄 요약: 개발과 운영을 따로 두지 않고, 자주 작게 내보내고 자동으로 확인하는 일하는 방식이다. CI·CD는 그 실무의 하나다.

## 정의
- AWS는 DevOps를 조직이 애플리케이션과 서비스를 빠르게 내놓는 능력을 높이는 문화 철학, 실무, 도구의 조합으로 정의한다([[DevOps란(AWS)]]).
- SWEBOK v4.0a는 DevOps를 6장 운영과 8장 형상 관리에서 다룬다([[SWEBOK v4.0a]], [[06 운영]]).

## 무엇이 드나
- 실무: 잦고 작은 갱신, [[CI·CD]], 코드형 인프라, 모니터링과 로깅, 소통과 협업([[DevOps란(AWS)]]).
- 포함 관계: [[CI·CD]]는 DevOps의 한 부분이다. [[MLOps]]는 DevOps 원칙을 ML에 가져온 것이고, [[LLMOps]]는 MLOps의 부분집합이다.

## 예시
이 분류는 이 노트의 것이고, 각 저장소의 ADR이 쓴 이름이 아니다.
- maat: 소비자 오류 처리와 DLQ(maat ADR-0006), `just secret`으로 값을 주입하는 로컬 Compose 운영(maat ADR-0013, maat PROJECT.md)이 운영 쪽이다.
- Ptah: 포맷 뒤 한 명령 복구(`just up`, Ptah ADR-0005)가 운영 쪽이다.

## 관련
- [[CI·CD]], [[MLOps]], [[LLMOps]], [[06 운영]]
