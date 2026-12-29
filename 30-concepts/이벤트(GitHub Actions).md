---
type: concept
created: 2026-12-28
area: ["operations"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["워크플로 트리거", "워크플로우 트리거", "workflow trigger"]
en_label: "event (GitHub Actions)"
definition: "저장소에서 일어나 워크플로 실행을 일으키는 특정 활동."
scope_note: "GitHub 문서의 이름은 event다. 옛 노트 이름 「워크플로 트리거」는 교안 키워드에서 왔고 별명으로 남겼다(사용자 결정, vault#36 2026-12-28)."
no_broader: "정의의 상위어 「활동」은 일상어 뜻(저장소에서 일어난 일)으로, ISO/IEC/IEEE 12207의 활동(프로세스를 이루는 작업 묶음)과 뜻이 달라 잇지 않았다."
related: ["[[워크플로(GitHub Actions)]]"]
derives_from: ["[[GitHub Actions 이해하기(GitHub)]]"]
---
# 이벤트(GitHub Actions)

> 한 줄 요약: 워크플로를 시작시키는 저장소의 활동이다.

## 정의
- 저장소에서 일어나 워크플로 실행을 일으키는 특정 활동. [[GitHub Actions 이해하기(GitHub)]]의 「Events」 항목을 우리말로 옮겼다.

## 헷갈리는 것·비교
- GitHub 문서의 이름은 event다. 교안 키워드는 트리거였다.

## 관계
- 하위(종류): [[수동 실행 트리거]]. 자료: workflow_dispatch를 워크플로를 손으로 실행하게 하는 「이벤트」로 정의한다
- 관련: [[워크플로(GitHub Actions)]]. 자료: 트리거(event)를 워크플로 실행을 일으키는 활동으로 정의한다
- 상위 없음: 정의의 상위어 「활동」은 일상어 뜻(저장소에서 일어난 일)으로, ISO/IEC/IEEE 12207의 활동(프로세스를 이루는 작업 묶음)과 뜻이 달라 잇지 않았다.

## 키워드 출처
- vault#36 교안 키워드 `workflow-trigger`. 뜻과 관계는 교안이 아니라 위 자료에서 가져왔다.
