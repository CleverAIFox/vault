---
type: concept
created: 2026-12-30
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["경량 태그", "lightweight tag", "Lightweight 태그"]
en_label: "lightweight tag"
definition: "태그 객체 없이 주어진 객체(보통 커밋 객체)를 바로 가리키는 태그 참조로, 그 객체에 붙인 이름일 뿐이다."
scope_note: "`git tag`에 -a, -s, -u, -m, -F, --trailer를 하나도 주지 않으면 만들어진다. git-tag 설명서는 경량 태그를 개인용이나 임시 표시용으로 둔다."
broader_generic: ["[[태그(Git)]]"]
related: ["[[주석 태그(Git)]]"]
derives_from: ["[[Git 참조 설명서(Git)]]"]
---
# 경량 태그(Git)

> 한 줄 요약: 커밋 같은 객체를 바로 가리키는 이름만 있는 Git 태그로, 개인용·임시 표시에 쓴다.

## 정의
- 태그 객체 없이 주어진 객체(보통 커밋 객체)를 바로 가리키는 태그 참조로, 그 객체에 붙인 이름일 뿐이다. [[Git 참조 설명서(Git)]]의 「git-tag DESCRIPTION」 설명에서 정리함(https://git-scm.com/docs/git-tag#_description).

## 관계
- 상위(종류): [[태그(Git)]]. 자료: git-tag DESCRIPTION이 경량 태그를 주어진 객체를 바로 가리키는 태그 참조라고 적는다. 태그 참조는 refs/tags/ 아래의 참조로 Git 용어집의 태그다.
- 관련: [[주석 태그(Git)]]. 자료: git-tag DESCRIPTION이 두 태그를 견주어, 주석 태그는 릴리스용이고 경량 태그는 개인용이나 임시 표시용이라고 적는다.

## 예시
- `git tag v1.4-lw`는 현재 커밋을 바로 가리키는 경량 태그를 만든다(git-tag DESCRIPTION의 「그 밖의 경우」).

## 헷갈리는 것·비교
- 경량 태그에는 만든 사람, 날짜, 메시지, 서명이 없다. 이것들은 [[주석 태그(Git)]]의 태그 객체에만 있다.
- `git describe` 같은 일부 명령은 기본으로 경량 태그를 무시한다(git-tag DESCRIPTION).
