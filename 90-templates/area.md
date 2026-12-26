---
type: area
created: {{date:YYYY-MM-DD}}
area: []
subject: []
tags: []
derives_from: ["[[SWEBOK v4.0a]]"]
---
# {{title}}

> 한 줄 정의(SWEBOK v4.0a 기준):

- 원래 이름:

## 이 영역이 다루는 주제
<!-- 선택: 쓸 말이 없으면 이 절을 지운다 -->

## 이 영역의 노트
<!-- 선택: 쓸 말이 없으면 이 절을 지운다 -->

```base
filters:
  and:
    - area.contains("영역값")
    - type != "area"
views:
  - type: table
    name: 이 영역의 노트
    order:
      - file.name
      - type
      - created
```
