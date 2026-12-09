#!/usr/bin/env bash
# 저장소 설정을 코드로 남긴다. 저장소 루트에서 실행: bash scripts/github-settings.sh
set -euo pipefail

# 병합 방식: 스쿼시만, PR 제목이 커밋 제목, 자동 병합 허용, 병합 후 브랜치 삭제
gh repo edit \
  --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false \
  --enable-auto-merge --delete-branch-on-merge --enable-wiki=false
gh api -X PATCH 'repos/{owner}/{repo}' \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY >/dev/null

# 비밀값 스캔과 푸시 차단(공개 저장소 무료)
gh api -X PATCH 'repos/{owner}/{repo}' \
  -f 'security_and_analysis[secret_scanning][status]=enabled' \
  -f 'security_and_analysis[secret_scanning_push_protection][status]=enabled' >/dev/null

# 라벨
gh label create task --color 0E8A16 --description "볼트 작업" --force
gh label create escaped-defect --color B60205 --description "새어 나간 결함" --force

# main 룰셋(이미 있으면 갱신)
id=$(gh api 'repos/{owner}/{repo}/rulesets' --jq '.[] | select(.name=="main") | .id')
if [[ -n "$id" ]]; then
  gh api -X PUT "repos/{owner}/{repo}/rulesets/$id" --input .github/ruleset.json >/dev/null
else
  gh api -X POST 'repos/{owner}/{repo}/rulesets' --input .github/ruleset.json >/dev/null
fi
echo "설정 완료"
