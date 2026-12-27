---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Software
access: public
basis: claim
source_kind: official-docs
url: https://github.com/plantuml-stdlib/C4-PlantUML
creator: [plantuml-stdlib]
claim: C4-PlantUML은 PlantUML 위에서 C4 그림(시스템 맥락, 컨테이너, 컴포넌트, 동적, 배포, C4 모양 시퀀스)을 그리는 매크로 모음이며, PlantUML 표준 라이브러리에도 마지막 릴리스가 들어 있어 `!include <C4/C4_Container>`로 인터넷 없이 쓸 수 있다.
checked: 2026-12-26
---
# C4-PlantUML 매크로 라이브러리(C4-PlantUML)

> 한 줄 요약: PlantUML로 C4 그림을 그리게 해 주는 매크로 라이브러리의 README다. 지원하는 그림 종류와 매크로 목록을 적는다.

## 출처
- 저자·기관: plantuml-stdlib 조직의 C4-PlantUML 저장소, MIT 라이선스
- 판: 최신 릴리스 v2.14.0(2026-08-26, GitHub releases API로 확인). README는 master 기준이다.
- 읽은 곳: https://github.com/plantuml-stdlib/C4-PlantUML README 본문(2026-12-26). Getting Started, Supported Diagram Types, Relationship Types, Version information, Background, IntelliJ 절을 읽었다. LayoutOptions.md, Themes.md, 예시 폴더는 읽지 않았다.

## 핵심
1. 지원 그림: System Context·System Landscape, Container, Component, Dynamic, Deployment, (C4 모양) Sequence. 그림마다 `C4_Context.puml`, `C4_Container.puml`, `C4_Component.puml`, `C4_Dynamic.puml`, `C4_Deployment.puml`, `C4_Sequence.puml`을 포함한다(Supported Diagram Types).
2. 포함 방법 셋: 저장소의 최신 파일을 URL로 `!include`(렌더할 때마다 인터넷 필요), 파일을 내려받아 `-DRELATIVE_INCLUDE="."`, 또는 PlantUML에 들어 있는 표준 라이브러리 `!include <C4/C4_Container>`(마지막 릴리스, 인터넷 불필요)(Including the C4-PlantUML library).
3. 시퀀스 그림은 완전히 지원하지 않는다. 기존 요소와 관계를 참가자와 호출로 다시 쓰고, 경계는 `{ }` 대신 `Boundary_End()`로 닫는다((C4 styled) Sequence diagram).

## 세부
- 요소 매크로: `Person`, `Person_Ext`, `System`, `SystemDb`, `SystemQueue`, `System_Ext`, `Container`, `ContainerDb`, `Component`, `Deployment_Node`(`Node`) 등. 경계는 `Boundary`, `Enterprise_Boundary`, `System_Boundary`, `Container_Boundary`.
- 관계: `Rel`, `BiRel`, 방향 고정 `Rel_U`·`Rel_D`·`Rel_L`·`Rel_R`.
- 태그(`AddElementTag`, `AddRelTag`)와 계산된 범례(`SHOW_LEGEND()`), 스프라이트, 링크(`$link`)를 붙일 수 있다. PNG는 링크를 지원하지 않아 SVG로 만든다고 적고, "Github does not support svg links in README.md"라고 덧붙인다.
- PlantUML v2.12.0에서 `LAYOUT_LANDSCAPE()`와 `Lay_*()`를 함께 쓸 때 배치가 바뀌었다. 옛 동작은 `!NO_LAY_ROTATE=1`로 되살린다(README 머리의 Important).
- 판 확인: `C4Version()`, `C4VersionDetails()`.
- 배경 절: PlantUML은 일관되지 않은 그림을 막지 않으므로 "a drawing tool and not a modeling tool"이라고 적는다.

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0015의 버린 선택지. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
