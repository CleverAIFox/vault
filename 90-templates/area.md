---
type: area
created: {{date:YYYY-MM-DD}}
area: []
tags: [swebok]
source: "[[SWEBOK v4.0a]]"
publish: false
---
# {{title}}

> 한 줄 정의(SWEBOK v4.0a 기준):

- 원래 이름:

## 이 영역이 다루는 주제

## 이 영역의 노트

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
