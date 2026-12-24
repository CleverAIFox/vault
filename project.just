# vault만의 레시피. 프로젝트 소유(템플릿 갱신이 덮어쓰지 않음).

# 버전은 tools/readonly-sync/manifest.json의 version이다.
# 읽기 전용 동기화 플러그인 릴리스: 검사 → 태그 → 릴리스 워크플로 → 자산 확인
release-sync:
    #!/usr/bin/env bash
    set -euo pipefail
    dir=tools/readonly-sync
    v="$(node -p "require('./$dir/manifest.json').version")"
    pv="$(node -p "require('./$dir/package.json').version")"
    [[ "$v" == "$pv" ]] || { echo "manifest.json($v)과 package.json($pv)의 version이 다릅니다."; exit 1; }
    [[ "$v" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "version이 X.Y.Z가 아닙니다: $v"; exit 1; }
    [[ "$(git branch --show-current)" == main ]] || { echo "main에서 실행합니다."; exit 1; }
    [[ -z "$(git status --porcelain)" ]] || { echo "커밋하지 않은 변경이 있습니다."; exit 1; }
    git fetch --quiet --tags origin main
    [[ "$(git rev-parse HEAD)" == "$(git rev-parse origin/main)" ]] || { echo "main이 origin/main과 다릅니다. just sync를 먼저 합니다."; exit 1; }
    if git rev-parse -q --verify "refs/tags/$v" >/dev/null; then echo "태그 $v가 이미 있습니다. version을 올립니다."; exit 1; fi
    (cd "$dir" && npm ci --no-audit --no-fund && npm run check)
    read -r -p "main($(git rev-parse --short HEAD))에 태그 $v를 만들어 올릴까요? [y/N] " ok
    [[ "$ok" == "y" ]] || exit 1
    git tag -a "$v" -m "readonly-sync $v"
    git push origin "refs/tags/$v"
    echo "릴리스 워크플로를 기다립니다."
    run=""
    for _ in $(seq 30); do
        run="$(gh run list --workflow readonly-sync-release.yml --branch "$v" --limit 1 --json databaseId --jq '.[0].databaseId // empty')"
        [[ -n "$run" ]] && break
        sleep 5
    done
    [[ -n "$run" ]] || { echo "워크플로 실행을 찾지 못했습니다."; exit 1; }
    gh run watch "$run" --exit-status
    assets="$(gh release view "$v" --json assets --jq '.assets[].name')"
    for f in main.js manifest.json; do
        grep -qx "$f" <<<"$assets" || { echo "릴리스 $v에 $f가 없습니다."; exit 1; }
    done
    echo "릴리스 $v: $(tr '\n' ' ' <<<"$assets")"
