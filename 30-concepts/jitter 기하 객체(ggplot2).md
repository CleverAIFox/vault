---
type: concept
created: 2026-12-28
area: ["construction"]
subject: ["ccs/human-centered-computing"]
tags: []
alt_labels: ["geom_jitter"]
en_label: "jitter geom (ggplot2)"
definition: "geom_point(position = \"jitter\")를 간편하게 쓰는 ggplot2의 기하 객체로, 각 점의 위치에 작은 무작위 변동을 더해 작은 데이터셋에서 값이 이산적이어서 생기는 겹쳐 그림을 다룬다."
scope_note: "ggplot2 문서의 뜻이다. 같은 패키지의 position_jitter는 위치 조정 쪽 이름이다."
no_broader: "상위가 될 개념 노트가 없다: 정의의 상위어 「기하 객체(ggplot2 geom)」."
related: ["[[겹침 처리 기법]]"]
derives_from: ["[[ggplot2 참조 문서(ggplot2)]]"]
---
# jitter 기하 객체(ggplot2)

> 한 줄 요약: 점 위치에 작은 무작위 변동을 더해 겹침을 다루는 ggplot2 기하 객체다.

## 정의
- geom_point(position = "jitter")를 간편하게 쓰는 ggplot2의 기하 객체로, 각 점의 위치에 작은 무작위 변동을 더해 작은 데이터셋에서 값이 이산적이어서 생기는 겹쳐 그림을 다룬다. [[ggplot2 참조 문서(ggplot2)]]의 「geom_jitter (Jittered points)」 항목을 우리말로 옮겼다(https://ggplot2.tidyverse.org/reference/geom_jitter.html).

## 헷갈리는 것·비교
- ggplot2 문서의 뜻이다. 같은 패키지의 position_jitter는 위치 조정 쪽 이름이다.

## 관계
- 상위 없음: 상위가 될 개념 노트가 없다: 정의의 상위어 「기하 객체(ggplot2 geom)」.
- 관련: [[겹침 처리 기법]]. 자료: Wilke 18.1절이 지터링을 겹침 처리 전략으로 들고, ggplot2의 geom_jitter는 그 지터링을 구현한 기하 객체다(기존 노트 정의).

## 키워드 출처
- vault#36 교안 키워드 `jittering`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
