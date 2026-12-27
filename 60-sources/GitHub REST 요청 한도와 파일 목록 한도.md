---
type: source
created: 2026-12-25
area: [construction, operations]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
creator: ["GitHub"]
claim: GitHub REST API는 무인증 요청을 IP 단위로 시간당 60회, 개인 인증 요청을 시간당 5,000회로 제한하고, 커밋 파일 목록과 재귀 트리 응답에도 따로 개수 한도를 둔다.
checked: 2026-12-25
---
# GitHub REST 요청 한도와 파일 목록 한도

> 한 줄 요약: GitHub REST API 문서 세 쪽에서 요청 횟수 한도, 커밋·비교 응답의 파일 목록 한도, 재귀 트리 응답 한도를 모았다.

## 출처
- GitHub, "Rate limits for the REST API" (https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), 날짜 표시 없음.
- GitHub, "REST API endpoints for commits"의 "Get a commit", "Compare two commits" 절 (https://docs.github.com/en/rest/commits/commits), 날짜 표시 없음.
- GitHub, "REST API endpoints for Git trees"의 "Get a tree" 절 (https://docs.github.com/en/rest/git/trees), 날짜 표시 없음.
- 확인 방법: 2026-12-25에 `https://docs.github.com/api/article/body?pathname=/en/rest/...`로 세 문서의 마크다운을 받아 직접 읽음.

## 핵심
1. 무인증 요청은 사용자나 앱이 아니라 요청을 보낸 IP 주소에 묶이고, 한도는 시간당 60회다. 개인 접근 토큰 등으로 인증하면 시간당 5,000회다("Primary rate limit for unauthenticated users", "...for authenticated users").
2. 커밋 하나를 가져올 때(Get a commit) 바뀐 파일이 300개를 넘으면 나머지 파일은 페이지 링크 헤더로 나뉘어 오고, 최대 3000개까지다. 두 커밋 비교(Compare two commits)는 파일 목록을 첫 페이지에만 싣고, 비교 전체에서 최대 300개까지다.
3. 재귀(`recursive`)로 트리를 받으면 항목 100,000개, 크기 7 MB가 한도다. 넘으면 응답의 `truncated`가 true가 되고, 하위 트리를 하나씩 재귀 없이 받아야 한다.

## 절별 요약

| 문서·절 | 내용 |
| --- | --- |
| Rate limits, 무인증 | 공개 데이터만 무인증으로 받을 수 있다. IP 단위, 시간당 60회. |
| Rate limits, 인증 | 개인 토큰, GitHub App·OAuth 앱이 사용자 대신 보낸 요청이 모두 개인 한도 시간당 5,000회를 함께 쓴다. GitHub Enterprise Cloud 조직 소유 앱은 15,000회. |
| Rate limits, `GITHUB_TOKEN` | Actions의 `GITHUB_TOKEN`은 저장소마다 시간당 1,000회. |
| Rate limits, 부차 한도 | 동시 요청은 100개를 넘을 수 없다(REST와 GraphQL이 함께 씀). |
| Rate limits, 상태 확인 | `x-ratelimit-limit`, `-remaining`, `-used`, `-reset`, `-resource` 응답 헤더로 본다. 지역마다 값이 조금 다를 수 있어 남은 횟수를 정확히 믿는 논리는 피하라고 한다. |
| Rate limits, 초과 | 기본 한도를 넘으면 `403` 또는 `429`, `x-ratelimit-remaining`이 0이다. `x-ratelimit-reset` 시각까지 다시 보내지 않는다. 부차 한도는 `retry-after`가 있으면 그만큼, 없으면 최소 1분 기다린다. |
| Commits, Get a commit | 기본 JSON 형식으로 받을 때 파일이 300개를 넘으면 나머지는 페이지로 나뉘고, 3000개까지다. 페이지마다 커밋 정보는 같고 파일 목록만 바뀐다. |
| Commits, Compare two commits | 페이지 인자 없이 부르면 커밋은 250개까지다. 페이지를 나누면 바뀐 파일 목록은 첫 페이지에만 있고 비교 전체에서 300개까지다. |
| Git trees, Get a tree | 재귀 응답은 항목 100,000개, 7 MB까지. 넘으면 `truncated: true`. `recursive`에 어떤 값(`0`, `"false"` 포함)을 주어도 재귀로 받는다. |

## 이슈의 기록과 다른 점
- 이슈는 "compare API 파일 수 한도(확인 필요)"로 적었다. 확인해 보니 "300개 넘으면 페이지로 나누고 최대 3000개"는 compare가 아니라 **Get a commit** 절의 안내다. compare 절에는 "파일 목록은 첫 페이지에만, 비교 전체에서 최대 300개"라고 적혀 있다. compare로는 300개를 넘는 바뀐 파일을 다 받을 수 없다는 뜻으로 읽힌다(추정: 문서에 그 이상 받는 방법은 적혀 있지 않음).

## 내 생각
- 읽기 전용 동기화 플러그인(`tools/readonly-sync/src/github.ts`)은 `/commits/{branch}`로 SHA를 받고 `/git/trees/{sha}?recursive=1`로 목록을 받으며 `truncated`면 멈춘다. 이 문서가 그 동작의 근거다. 토큰 없이 쓰면 같은 IP(같은 와이파이의 여러 기기)가 시간당 60회를 나눠 쓴다.
- 변경분만 받으려고 compare를 쓰면 바뀐 파일이 300개를 넘을 때 목록이 빠진다(추정). 트리 전체를 받는 지금 방식이 이 한도를 피한다.

## 어디에 쓸까
- [[06 운영]]
- [[Renovate GitHub App 실행]]
- 이미 기대는 곳: 이 저장소 `tools/readonly-sync/README.md`의 「토큰」 절(2026-12-27 조사에서 링크를 더했다).
