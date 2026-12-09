set positional-arguments

default:
    @just --list

# 클론 직후 한 번: 커밋 전·커밋 메시지 훅 설치
setup:
    pre-commit install

# 변경을 브랜치로 커밋하고 PR을 열어, CI 통과 시 자동 병합
# 예: just ship "docs: 원칙 7개 초안"
ship msg:
    #!/usr/bin/env bash
    set -euo pipefail
    git status --short
    read -r -p "위 변경을 모두 커밋할까요? [y/N] " ok
    [[ "$ok" == "y" ]] || exit 1
    branch="work/$(date +%Y%m%d-%H%M%S)"
    git switch -c "$branch"
    git add -A
    git commit -m "$1"
    git push -u origin "$branch"
    gh pr create --fill
    gh pr merge --auto --squash --delete-branch
    git switch main

# 병합된 뒤 main을 최신으로
sync:
    git switch main
    git pull --ff-only
    git fetch --prune

# 훅과 액션 버전을 최신으로 올리고 액션은 커밋 SHA로 고정
update:
    pre-commit autoupdate
    pinact run -u
