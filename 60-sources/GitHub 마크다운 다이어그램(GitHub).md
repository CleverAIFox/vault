---
type: source
created: 2026-12-26
area: [construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams
creator: [GitHub]
claim: GitHub 마크다운은 mermaid, geojson, topojson, stl 네 가지 코드 블록만 그림으로 그리며, 이슈, 토론, PR, 위키, 마크다운 파일에서 동작한다.
checked: 2026-12-26
---
# GitHub 마크다운 다이어그램(GitHub)

> 한 줄 요약: GitHub가 마크다운 안의 어떤 코드 블록을 그림으로 그려 주는지 적은 공식 문서다.

## 출처
- 저자·기관: GitHub Docs, "Creating diagrams"
- 판: 쪽에 날짜가 없다.
- 읽은 곳: 위 URL 본문 전체(2026-12-26)

## 핵심
1. 그림 문법은 넷이다: Mermaid, GeoJSON, TopoJSON, ASCII STL. 코드 블록 언어 식별자는 `mermaid`, `geojson`, `topojson`, `stl`이다.
2. 그림은 GitHub Issues, Discussions, pull requests, 위키, 마크다운 파일에서 그려진다.
3. GitHub가 쓰는 Mermaid 판은 `info`만 담은 mermaid 블록으로 확인한다. 서드파티 Mermaid 플러그인을 쓰면 오류가 날 수 있다고 적는다.

## 내 생각
- 이 문서의 목록에 PlantUML, D2, LikeC4는 없다. 그런 그림을 저장소에서 보이려면 이미지나 정적 사이트로 따로 만들어야 한다고 추론할 수 있으나, 문서가 직접 말하지는 않는다.
- Mermaid C4 문법이 GitHub에서 그려지는지는 이 문서가 다루지 않는다(「확인 필요」).

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0015(vault#140이 이 ADR을 위해 썼다). 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
