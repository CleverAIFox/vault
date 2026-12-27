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
url: https://mermaid.js.org/syntax/c4.html
creator: [Mermaid]
claim: Mermaid의 C4 문법은 C4-PlantUML과 호환되며 다섯 그림(맥락, 컨테이너, 컴포넌트, 동적, 배포)을 지원하지만, 자동 배치 알고리즘 없이 문장 순서로 배치하고 스프라이트, 태그, 링크, 범례는 아직 지원하지 않는다.
checked: 2026-12-26
---
# Mermaid C4 다이어그램(Mermaid)

> 한 줄 요약: Mermaid 공식 문법 문서의 C4 쪽이다. 지원하는 그림과 매크로, 지원하지 않는 기능을 목록으로 적는다.

## 출처
- 저자·기관: Mermaid 프로젝트(공식 문서 mermaid.js.org)
- 판: 쪽에 날짜가 없다. 본문이 v11.17.1의 변경(줄바꿈 기본값)을 적는다.
- 읽은 곳: https://mermaid.js.org/syntax/c4.html 본문 전체(2026-12-26). 예시 그림 코드는 첫 예시만 자세히 읽었다.

## 핵심
1. "Mermaid's C4 diagram syntax is compatible with plantUML." 문법은 C4-PlantUML 문서를 따르라고 한다.
2. 지원 그림 다섯: `C4Context`, `C4Container`, `C4Component`, `C4Dynamic`, `C4Deployment`.
3. 배치는 완전 자동 배치 알고리즘을 쓰지 않는다. 문장을 쓰는 순서로 모양의 위치를 바꾸고, 줄당 모양 수와 경계 수는 `UpdateLayoutConfig`로 조정한다(기본 `c4ShapeInRow` 4, `c4BoundaryInRow` 2). `Lay_U`·`Lay_D`·`Lay_L`·`Lay_R`은 지원할 계획이 없다.

## 지원하지 않는 것
- 단기적으로 지원하지 않는 미완성 기능: sprite, tags, link, Legend.
- `AddElementTag`, `AddRelTag`, `RoundedBoxShape()`, `DashedLine()` 같은 사용자 정의 태그와 모양 함수.
- `RelIndex`는 문법만 받고 index 값을 무시한다. 번호는 `Rel` 문장 순서로 정한다.
- 스타일은 고정이다. 스킨마다 다른 CSS를 주지 않는다.

## 그 밖
- `UpdateElementStyle`, `UpdateRelStyle`(글자 위치 `offsetX`, `offsetY` 추가)은 지원한다.
- v11.17.1부터 C4 그림은 기본으로 글을 줄바꿈하고, `wrap` 또는 `c4.wrap`을 false로 두면 끈다.

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0015의 버린 선택지. 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
