---
type: concept
created: 2026-12-30
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
alt_labels: ["주석 태그", "annotated tag", "Annotated 태그"]
en_label: "annotated tag"
definition: "`git tag`의 -a, -s, -u로 만든 태그 객체를 가리키는 태그로, 만든 날짜, 태그한 사람의 이름과 메일, 태그 메시지, 선택적인 암호 서명을 담는다."
scope_note: "git-tag 설명서는 「태그 객체」 자체를 주석 태그라 부르고, 명령은 그 태그 객체를 가리키는 태그 참조를 refs/tags/에 더한다. 이 노트는 그 참조와 태그 객체를 묶어 한 태그로 본다. -s나 -u로 서명한 것은 서명된 태그 객체다(Git 용어집 tag object). 설명서는 주석 태그를 릴리스용으로 둔다."
broader_generic: ["[[태그(Git)]]"]
related: ["[[경량 태그(Git)]]", "[[릴리스]]"]
derives_from: ["[[Git 참조 설명서(Git)]]", "[[Git 용어집(Git)]]"]
---
# 주석 태그(Git)

> 한 줄 요약: 만든 사람, 날짜, 메시지(와 서명)를 담은 태그 객체를 가리키는 Git 태그로, 릴리스에 쓴다.

## 정의
- `git tag`의 -a, -s, -u로 만든 태그 객체를 가리키는 태그로, 만든 날짜, 태그한 사람의 이름과 메일, 태그 메시지, 선택적인 암호 서명을 담는다. [[Git 참조 설명서(Git)]]의 「git-tag DESCRIPTION」 설명에서 정리함(https://git-scm.com/docs/git-tag#_description).

## 관계
- 상위(종류): [[태그(Git)]]. 정의 견줌: 정의가 「…태그 객체를 가리키는 태그로」라고 상위어를 태그로 둔다. git-tag DESCRIPTION은 태그 객체 자체를 주석 태그라 부르므로, 참조와 객체를 한 태그로 보는 것은 이 노트의 scope_note를 따른다.
- 관련: [[경량 태그(Git)]]. 자료: git-tag DESCRIPTION이 두 태그를 견주어, 경량 태그는 객체에 붙인 이름일 뿐이라고 적는다.
- 관련: [[릴리스]]. 자료: git-tag DESCRIPTION이 주석 태그는 릴리스용이라고 적는다.

## 예시
- `git tag -a v1.4 -m "1.4 릴리스"`는 주석 태그를 만든다. -m만 주고 -a, -s, -u를 빼도 -a를 준 것으로 본다(git-tag DESCRIPTION).
- `git tag -s v1.4 -m "..."`는 서명된 주석 태그를 만든다. 서명 방식(OpenPGP, X.509, SSH)은 gpg.format 설정이 정한다(git-tag DESCRIPTION).

## 헷갈리는 것·비교
- [[경량 태그(Git)]]는 태그 객체 없이 커밋 같은 객체를 바로 가리킨다. `git describe` 같은 일부 명령은 기본으로 경량 태그를 무시한다(git-tag DESCRIPTION).
- 주석 태그도 지우거나 -f로 옮길 수 있어 바뀌지 않는 것이 아니다(git-tag OPTIONS, On Re-tagging).
