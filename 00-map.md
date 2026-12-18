# 볼트 지도

볼트 전체를 안내하는 시작점이다. 규칙은 [[00-schema]].

## 노트 유형과 관계

```mermaid
graph LR
  principle["원칙"] -- derives_from --> incident["사고"]
  principle -- derives_from --> source["자료"]
  principle -- enforced_by --> artifact["실물: aind 파일·검사"]
  decision["결정"] -- derives_from --> source
  decision -- supersedes --> decision
  incident -- prevented_by --> artifact
  incident -- project --> project["프로젝트"]
  concept["개념"] -- derives_from --> source
  area["영역 허브"] -. area 값으로 묶음 .-> concept
  area -.-> principle
  area -.-> decision
```

## 영역 허브(SWEBOK v4.0a)

| | | |
| --- | --- | --- |
| [[01 요구사항]] | [[02 아키텍처]] | [[03 설계]] |
| [[04 구축]] | [[05 테스트]] | [[06 운영]] |
| [[07 유지보수]] | [[08 형상 관리]] | [[09 공학 관리]] |
| [[10 공학 프로세스]] | [[11 모델과 방법]] | [[12 품질]] |
| [[13 보안]] | [[14 전문가 실무]] | [[15 공학 경제]] |
| [[16 컴퓨팅 기초]] | [[17 수학 기초]] | [[18 공학 기초]] |

## 최근 노트

```base
filters:
  and:
    - type != "area"
views:
  - type: table
    name: 최근 노트
    order:
      - file.name
      - type
      - created
    sort:
      - property: created
        direction: DESC
    limit: 20
```
