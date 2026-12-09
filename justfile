set positional-arguments

default:
    @just --list

# 클론 직후 한 번: 커밋 전·커밋 메시지 훅 설치
setup:
    pre-commit install

# 변경을 브랜치로 커밋하고 PR을 열어, CI 통과 시 자동 병합
ship msg:
    #!/usr/bin/env bash
    set -euo pipefail
    if [[ -z "$(git status --porcelain)" ]]; then
        echo "커밋할 변경이 없습니다."
        exit 1
    fi
    git status --short
    read -r -p "위 변경을 모두 커밋할까요? [y/N] " ok
    [[ "$ok" == "y" ]] || exit 1
    branch="work/$(date +%Y%m%d-%H%M%S)"
    git switch -c "$branch"
    git add -A
    if ! git commit -m "$1"; then
        echo "훅이 파일을 고쳤다면 다시 담아 한 번 더 커밋합니다."
        git add -A
        git commit -m "$1"
    fi
    git push -u origin "$branch"
    gh pr create --fill
    gh pr merge --auto --squash --delete-branch
    git switch main

# 병합 뒤 main 최신화, 원격에서 지워진 로컬 브랜치 삭제
sync:
    #!/usr/bin/env bash
    set -euo pipefail
    git switch main
    git pull --ff-only
    git fetch --prune
    for b in $(git branch --format '%(refname:short) %(upstream:track)' | awk '$2 == "[gone]" {print $1}'); do
        git branch -D "$b"
    done

# 훅과 액션 버전을 최신으로 올리고 액션은 커밋 SHA로 고정
update:
    pre-commit autoupdate
    pinact run -u
