---
type: source
created: 2026-12-26
area: [architecture]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.structurizr.com/export
creator: [Structurizr]
claim: Structurizr의 무료 오픈소스 export 명령은 작업 공간의 뷰를 PlantUML, C4-PlantUML, Mermaid, WebSequenceDiagrams, 정적 HTML 사이트, PNG·SVG, JSON으로 뷰마다 파일 하나씩 내보내며, 내보낸 형식은 Structurizr 자체 도구의 모양과 기능을 다 지원하지 않는다.
checked: 2026-12-26
---
# Structurizr 내보내기(Structurizr)

> 한 줄 요약: Structurizr 작업 공간(DSL·JSON)을 다른 그림 형식과 정적 사이트로 내보내는 `export` 명령의 공식 설명이다.

## 출처
- 저자·기관: Structurizr(공식 문서 docs.structurizr.com)
- 판: 쪽에 날짜가 없다. 사이드바의 바이너리 판은 v2026.09.19다.
- 읽은 곳: https://docs.structurizr.com/export 본문 전체(2026-12-26). 하위 쪽(PlantUML, C4-PlantUML, Mermaid, Static site, PNG and SVG)은 읽지 않았다.

## 핵심
1. `export`는 무료 오픈소스 명령이고, 뷰마다 파일을 하나씩 만든다. 출력 폴더를 주지 않으면 작업 공간 파일과 같은 폴더에 쓴다.
2. 형식(`-format`): `plantuml`(=`plantuml/structurizr`), `plantuml/c4plantuml`, `mermaid`, `websequencediagrams`(동적 뷰만), `static`(정적 HTML 사이트), `png`·`svg`(Structurizr 브라우저 렌더러 사용), `json`, `theme`, 사용자 정의 클래스 이름.
3. "the export formats do not support all available shapes/features when compared to Structurizr playground, local, and server." 내보낸 형식에서는 일부 모양과 기능이 빠진다.

## 세부
- 필수 선택지: `-workspace`(JSON·DSL 파일 경로나 URL), `-format`. 선택: `-output`.
- 사용자 정의 내보내기: structurizr-export Java 라이브러리의 `DiagramExporter`(뷰 여러 개) 또는 `WorkspaceExporter`(정의 하나)를 구현해 JAR로 묶고, 작업 공간 옆 `plugins` 폴더에 둔다.
- 예: `export -workspace workspace.dsl -format json`은 DSL을 JSON 작업 공간으로 바꾼다.

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0015의 버린 선택지와 다시 볼 조건. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
