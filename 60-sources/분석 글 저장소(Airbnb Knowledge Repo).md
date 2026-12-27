---
type: source
created: 2026-12-27
area: [practice]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Software
access: public
basis: claim
source_kind: official-docs
url: https://github.com/airbnb/knowledge-repo
creator: ["Airbnb"]
claim: Airbnb Knowledge Repo는 분석 글을 노트북째(제목·저자·태그·날짜·tldr 머리 정보를 붙여) git 저장소에 올리고 PR 검토를 거쳐 합치게 해, 재현할 수 있는 분석 공유를 내세웠다. 저장소는 보관(읽기 전용) 상태다.
checked: 2026-12-27
---
# 분석 글 저장소(Airbnb Knowledge Repo)

> 한 줄 요약: 데이터 분석 한 건을 머리 정보가 붙은 글 하나로 만들고, 코드와 함께 저장소에 올려 PR로 검토하는 Airbnb의 오픈 소스 도구.

## 출처
- 저자·기관: Airbnb, GitHub airbnb/knowledge-repo(Apache-2.0). 저장소 생성 2016-08-17, 마지막 푸시 2024-09-04, 지금은 보관(archived) 상태(GitHub API, 2026-12-27).
- 읽은 곳: README와 `docs/workflows/writing.rst`의 「TLDR Reference」·「Creating」~「Submitting」(2026-12-27). README가 가리키는 Medium 소개 글(Scaling Knowledge at Airbnb)은 자동 접속이 거부돼(403) 읽지 못했다.

## 핵심
1. 목적(README): 데이터 과학자와 기술 직군의 지식 공유를 그 직군이 늘 쓰는 형식과 도구로 한다. 노트북(R Markdown, Jupyter)을 중심에 둬 재현할 수 있는 연구를 북돋는다.
2. 올리는 길(README): 마크다운 글을 GitHub로 바로 올리거나, 내장 편집기로 올린다.
3. 머리 정보(writing.rst 「Creating」): 글마다 정해진 머리 형식이 있다. 예시 칸은 title, authors, tags, created_at, updated_at, tldr(내용과 발견의 짧은 설명)이다.
4. 절차(「TLDR Reference」): 틀로 글을 만들고, 처음부터 끝까지 돌아가는지 확인한 뒤 추가하고, 미리 보고, 제출한다. 원격 저장소에서 병합 검토를 요청하고(예: GitHub PR), 검토 뒤 master에 합친다.

## 내 생각
- aind ADR-0005(분석 노트 양식)의 선례다. 분석 하나를 짧은 문서 하나로, 머리 정보(요약 한 줄 포함)를 붙여, 검토를 거쳐 저장소에 둔다는 점이 같다.
- 다른 점: Knowledge Repo는 노트북 자체를 올려 재현성을 얻고, ADR-0005는 출력 로그를 남기지 않고 재현 명령을 적는다.
- 2026-12-26 vault#126에서 지운 옛 노트는 git·PR 검토 부분을 「확인 필요」로 남겼다. 이번에 writing.rst에서 그 부분을 확인했다.

## 어디에 쓸까
- aind ADR-0005, CleverAIFox/vault#167
