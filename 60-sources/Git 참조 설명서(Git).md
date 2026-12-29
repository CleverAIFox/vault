---
type: source
created: 2026-12-28
area: ["configuration", "practice"]
subject: ["ccs/software-and-its-engineering"]
tags: []
dc_type: Text
access: public
basis: definition
source_kind: official-docs
url: https://git-scm.com/docs
creator: ["Git 프로젝트"]
claim: "Git 명령 설명서는 git reset, status, add, clone, init, config, merge, commit, branch와 gitignore의 동작과 형식을 정의한다."
checked: 2026-12-29
---
# Git 참조 설명서(Git)

> 한 줄 요약: Git 명령 설명서는 git reset, status, add, clone, init, config, merge, commit, branch와 gitignore의 동작과 형식을 정의한다.

## 출처
- git-scm.com 최신판. 쪽마다 last updated 표시: git-reset 2.54.0, git-status 2.53.0, git-commit 2.55.0, 나머지 2.98.0
- 읽은 곳: https://git-scm.com/docs/git-reset, git-status, git-add, git-clone, git-init, git-config, git-merge, git-commit, git-branch, gitignore, 2026-12-28
- 읽은 곳(더함): https://git-scm.com/docs/git-gc (git-gc last updated in 2.98.0; --prune, gc.pruneExpire, gc.worktreePruneExpire, NOTES), https://git-scm.com/docs/git-prune (--expire), 2026-12-29

## 핵심
1. git-reset NAME, DESCRIPTION(https://git-scm.com/docs/git-reset#_description): HEAD나 인덱스를 알려진 상태로 맞추는 Git 명령이다. 커밋을 주면 HEAD가 가리키는 커밋을 바꾸어 커밋, 병합, 리베이스, 풀 같은 작업을 되돌릴 수 있게 하고, 파일이나 디렉터리를 주면 그 파일들의 스테이징된 판을 고친다.
2. git-status NAME, DESCRIPTION(https://git-scm.com/docs/git-status#_description): 작업 트리의 상태를 보여 주는 Git 명령이다. 인덱스와 현재 HEAD 커밋이 다른 경로, 작업 트리와 인덱스가 다른 경로, 작업 트리에서 Git이 추적하지 않는(gitignore로 무시되지도 않는) 경로를 표시한다.
3. git-add NAME, DESCRIPTION(https://git-scm.com/docs/git-add#_description): 새 파일이나 바뀐 파일의 내용을 인덱스(스테이징 영역)에 더하는 Git 명령이다. 인덱스는 다음 커밋의 내용을 준비하는 곳이다.
4. git-clone NAME, DESCRIPTION(https://git-scm.com/docs/git-clone#_description): 저장소를 새로 만든 디렉터리에 복제하는 Git 명령이다. 복제한 저장소의 브랜치마다 원격 추적 브랜치를 만들고, 복제한 저장소의 현재 활성 브랜치에서 갈라진 첫 브랜치를 만들어 체크아웃한다.
5. git-init NAME, DESCRIPTION(https://git-scm.com/docs/git-init#_description): 빈 Git 저장소를 만들거나 이미 있는 저장소를 다시 초기화하는 Git 명령이다. 만드는 저장소는 objects, refs/heads, refs/tags 하위 디렉터리와 템플릿 파일을 담은 .git 디렉터리이다.
6. git-config NAME, CONFIGURATION FILE(https://git-scm.com/docs/git-config#_configuration_file): 저장소 옵션이나 전역 옵션을 읽고 설정하는 Git 명령이다. 옵션은 Git 명령의 동작에 영향을 주는 설정 파일의 변수로 저장된다.
7. git-merge TRUE MERGE, merge.conflictStyle(https://git-scm.com/docs/git-merge#Documentation/git-merge.txt-mergeconflictStyle): 병합에서 충돌한 부분을 작업 트리 파일에 적을 때 그 구간을 표시하는 표지이다. 기본 형식에서는 <<<<<<< 표지, 한쪽의 변경, ======= 표지, 다른 쪽의 변경, >>>>>>> 표지 순으로 적는다.
8. gitignore DESCRIPTION(https://git-scm.com/docs/gitignore#_description): Git이 무시해야 할, 일부러 추적하지 않는 파일을 지정하는 파일이다. 줄마다 패턴 하나를 적으며, 이미 Git이 추적하는 파일에는 영향을 주지 않는다.
9. git-commit DESCRIPTION, DISCUSSION(https://git-scm.com/docs/git-commit#_discussion): 커밋에 담겨 그 커밋의 변경을 설명하는 로그 메시지이다. 첫 빈 줄까지의 글은 커밋 제목으로 다뤄지며, 변경을 요약한 짧은(50자 이하) 한 줄로 시작하고 빈 줄 뒤에 자세한 설명을 쓰는 것이 권장된다.
10. git-branch NAME(https://git-scm.com/docs/git-branch#_name): 브랜치를 나열하거나 만들거나 지우는 Git 명령이다.
11. git gc --prune=<date>(https://git-scm.com/docs/git-gc): date보다 오래된 느슨한 객체를 지운다. 기본은 2주 전이고 gc.pruneExpire로 바꾼다. --prune=now는 나이와 상관없이 지우며, 다른 프로세스가 동시에 저장소에 쓰고 있으면 저장소가 깨질 위험을 키운다.
12. gc.pruneExpire(https://git-scm.com/docs/git-gc#Documentation/git-gc.txt-gcpruneExpire): git gc는 prune --expire 2.weeks.ago를 부른다. 이 설정은 그 유예 기간(grace period)을 바꾼다. "now"는 유예 기간을 없애 도달할 수 없는 객체를 바로 지우고, "never"는 지우지 않는다. 이 기능은 git gc가 저장소에 쓰는 다른 프로세스와 동시에 돌 때 저장소가 깨지는 것을 막는 데 돕는다. gc.worktreePruneExpire는 같은 뜻으로 작업 트리 정리에 3개월을 둔다.
13. git gc NOTES(https://git-scm.com/docs/git-gc#NOTES): git gc는 브랜치, 태그, 인덱스, 원격 추적 브랜치, reflog, refs/* 아래의 무엇이든 가리키는 객체를 남긴다. 동시에 도는 다른 프로세스가 쓰고 있지만 아직 참조를 만들지 않은 객체를 지울 위험이 있고, 그 프로세스가 지워진 객체에 나중에 참조를 더하면 저장소가 깨질 수 있다. 이를 크게 줄이는 기능은 둘이다. --prune 날짜보다 수정 시각이 새로운 객체와 거기서 닿는 모든 것은 남긴다. 객체를 더하는 대부분의 작업은 이미 있는 객체의 수정 시각을 갱신한다. 이것도 완전한 해결은 아니어서 동시에 명령을 돌리는 사용자는 낮은 깨짐 위험을 안고 간다.
14. git prune --expire <time>(https://git-scm.com/docs/git-prune): time보다 오래된 느슨한 객체만 만료시킨다. 대부분의 경우 사용자는 git prune을 부르는 git gc를 돌린다.

## 어디에 쓸까
- 아래 개념 노트의 정의 근거(vault#36 2차). 교안에서는 키워드만 가져왔고, 뜻은 이 자료에서 가져왔다.
- [[git reset]], [[git status]], [[git add]], [[git clone]], [[git init]], [[git config]], [[충돌 마커]], [[gitignore 파일]], [[커밋 메시지]], [[git branch]]
- vault#239: 개념 [[유예 기간(Git)]]의 정의 근거(고아 파일과 유예 기간).
