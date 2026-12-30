---
type: source
created: 2026-12-28
area: ["configuration"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://git-scm.com/docs/gitglossary
creator: ["Git 프로젝트"]
claim: Git 공식 문서의 용어집(gitglossary)은 저장소, 커밋, 브랜치, 병합, 인덱스, 작업 트리, HEAD, 원격 저장소, 리베이스, 풀, 푸시, 객체 이름 같은 Git 용어의 뜻을 정한다.
checked: 2026-12-30
---
# Git 용어집(Git)

> 한 줄 요약: Git 공식 매뉴얼의 용어집 쪽. Git이 쓰는 낱말의 뜻을 Git 스스로 정한다.

## 출처
- Git 프로젝트, gitglossary(7) — A Git Glossary. 쪽에 「last updated in 2.98.0」으로 나온다(2026-12-21).
- 읽은 곳: https://git-scm.com/docs/gitglossary (2026-12-28, 보조 에이전트가 읽고 원문을 보고)

## 핵심
1. repository: 참조(ref)들과, 그 참조에서 닿는 모든 객체를 담은 객체 데이터베이스를 함께 묶은 것.
2. commit: Git 이력의 한 점. 프로젝트의 전체 이력은 서로 이어진 커밋들의 집합으로 나타난다. 다른 버전 관리 시스템의 리비전이나 버전에 해당한다.
3. branch: 개발의 한 줄기. 브랜치에서 가장 최근의 커밋을 그 브랜치의 끝(tip)이라 한다.
4. merge: 다른 브랜치(다른 저장소의 것일 수도 있다)의 내용을 현재 브랜치로 가져오는 일. 다른 저장소의 브랜치이면 먼저 가져온(fetch) 뒤 병합한다.
5. index: 파일들의 상태 정보와 함께, 내용은 객체로 저장된 파일 모음. 작업 트리의 저장된 판이다.
6. working tree: 실제로 체크아웃된 파일들의 트리. 보통 HEAD 커밋의 트리 내용에, 아직 커밋하지 않은 로컬 변경을 더한 것이다.
7. HEAD: 현재 브랜치. 작업 트리는 보통 HEAD가 가리키는 트리의 상태에서 나온다. HEAD는 저장소의 헤드 가운데 하나를 가리키는 참조이며, 분리된 HEAD(detached HEAD)일 때는 임의의 커밋을 바로 가리킨다.
8. remote repository: 같은 프로젝트를 추적하지만 다른 곳에 있는 저장소. 원격 저장소와는 가져오기(fetch)나 푸시로 주고받는다.
9. rebase: 한 브랜치의 변경들을 다른 기준점 위에 다시 적용하고, 그 브랜치의 헤드를 그 결과로 옮기는 일.
10. pull: 브랜치를 가져와(fetch) 병합하는 일.
11. object name: 객체의 고유 식별자. 보통 16진수 40글자로 나타내며, 흔히 SHA-1이라고도 부른다.
12. push: 원격 저장소에서 브랜치의 헤드 참조를 받아 그것이 로컬 헤드의 조상인지 보고, 조상이면 로컬 헤드에서 닿지만 원격에 없는 객체를 모두 원격 객체 데이터베이스에 넣고 원격 헤드 참조를 갱신하는 일. 조상이 아니면 푸시는 실패한다.
13. commit(https://git-scm.com/docs/gitglossary#def_commit): 서로 이어진 커밋들의 집합으로 나타나는 프로젝트의 전체 이력이다.
14. ref(https://git-scm.com/docs/gitglossary#def_ref): 객체 이름이나 다른 참조를 가리키는 이름이다. 다른 참조를 가리키면 심볼릭 참조라 한다. 참조는 저장소에 저장된다(2026-12-30 읽음).
15. tag(https://git-scm.com/docs/gitglossary#def_tag): refs/tags/ 이름공간 아래에서 임의 종류의 객체(보통 태그 객체나 커밋 객체)를 가리키는 참조다. 헤드와 달리 커밋 명령으로 갱신되지 않고, 커밋 조상 사슬의 특정 지점을 표시하는 데 가장 흔히 쓰인다(2026-12-30 읽음, last updated 2.98.0).
16. tag object(https://git-scm.com/docs/gitglossary#def_tag_object): 다른 객체를 가리키는 참조를 담은 객체로, 커밋 객체처럼 메시지를 담을 수 있다. (PGP) 서명을 담으면 서명된 태그 객체라 한다(2026-12-30 읽음).

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 시범). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[저장소(Git)]], [[커밋(Git)]], [[브랜치]], [[병합(Git)]], [[스테이징 영역]], [[작업 트리]], [[HEAD]], [[원격 저장소]], [[리베이스]], [[풀(Git)]], [[커밋 해시]], [[푸시(Git)]]
- vault#36 2차에서 정의 근거로 더 쓴 개념 노트: [[커밋 이력]]
- 개념 [[태그(Git)]], [[주석 태그(Git)]]의 정의 근거(2026-12-30).
