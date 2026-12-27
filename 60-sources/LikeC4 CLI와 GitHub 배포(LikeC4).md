---
type: source
created: 2026-12-26
area: [architecture, construction]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Text
access: public
basis: claim
source_kind: official-docs
url: https://likec4.dev/tooling/cli/
creator: [LikeC4]
claim: LikeC4 CLI는 `likec4 build`로 정적 사이트를 만들고 `likec4 validate`로 문법·의미 오류와 낡은 수동 배치를 검사하며, 오류가 있으면 validate는 0이 아닌 코드로 끝난다. GitHub Pages에는 base 경로를 맞추고 404.html을 두어 올린다.
checked: 2026-12-26
---
# LikeC4 CLI와 GitHub 배포(LikeC4)

> 한 줄 요약: LikeC4 공식 문서 네 쪽에서 CLI의 build·validate, GitHub Action, Pages 배포, CI 검사 방법을 모았다.

## 출처
- 저자·기관: LikeC4 프로젝트(공식 문서 사이트 likec4.dev)
- 판: 사이드바의 Changelog가 최신판을 1.62.0으로 적는다. 쪽마다 날짜는 없다.
- 읽은 곳(2026-12-26, 공식 문서 본문 전체):
  - CLI: https://likec4.dev/tooling/cli/
  - GitHub Actions: https://likec4.dev/tooling/github/
  - Publish your diagrams: https://likec4.dev/guides/publish/
  - Validate your model in CI: https://likec4.dev/guides/validate-your-model/
- 읽지 않은 것: likec4/template 저장소, App config(실험 기능) 문서, DSL 문서(식별자 문법 포함)

## 핵심
1. `likec4 build`는 그림을 담은 정적 사이트를 만든다. 사이트는 만들 때 준 base 경로(기본 `/`)에서만 동작하고, `--base "./"`로 어느 경로에서나 동작하게 만들 수 있다(CLI, Build static website).
2. `likec4 validate`는 문법·의미 오류와 레이아웃 낡음(수동 배치가 모델과 맞지 않음)을 검사한다. 오류가 있거나 경고가 `--max-warnings`를 넘으면 0이 아닌 코드로 끝난다. 경고만으로는 `--max-warnings`를 주지 않는 한 실패하지 않는다(CLI, Validate; Validate in CI는 "exits with code 1"이라고 적는다).
3. GitHub Pages는 SPA 대체 경로가 없으므로 `index.html`을 `404.html`로 복사하거나 `--use-hash-history`로 빌드한다. 공식 Action(`likec4/actions@v1`)은 이 복사를 대신 해 준다(Publish, Deploy to GitHub Pages; GitHub Actions, Build website).

## CLI(build, validate, 그 밖)
- 하는 일: 개발 서버(핫 리로드), 정적 사이트 빌드, PNG·JPEG·JSON·Markdown·Draw.io 내보내기, Mermaid·Dot·D2·PlantUML 소스 생성, 검사와 서식, 모델 diff 적용과 안전한 삭제, LikeC4 Cloud 게시, LSP·MCP 서버.
- 원본 파일: 현재 폴더에서 `*.c4`, `*.likec4`를 재귀로 찾는다(`likec4 start`).
- `build` 선택지: `--output, -o`(기본 작업 공간의 `dist`), `--base`, `--use-hash-history`, `--output-single-file`(HTML 파일 하나), `--use-dot`(Graphviz 바이너리 사용, 기본은 내장 WASM). 내부에서 Vite의 `vite build`를 부른다.
- `validate` 선택지: `--max-warnings`(0이면 경고 하나에도 실패), `--no-layout`(레이아웃 낡음 검사 생략), `--file, -f`, `--project, -p`, `--json`(valid, errors, warnings, maxWarnings, stats).
- `format --check`는 서식이 안 맞는 파일이 있으면 1로 끝난다.
- 짧은 선택지는 명령마다 뜻이 다르므로 스크립트에는 긴 이름을 쓰라고 한다(예: `-o`가 build에서는 `--output`, 내보내기에서는 `--outdir`).
- `export markdown`은 프로젝트 폴더마다 README.md를 쓰고 뷰를 Mermaid 그림으로 넣는다. "GitHub and GitLab render it"이라고 적는다.
- 문서는 `build`가 원본에 오류가 있을 때 어떤 종료 코드를 내는지 적지 않는다(「확인 필요」).

## GitHub Action(likec4/actions@v1)
- `action`(build, export, codegen), `path`, `output`, `base`, `use-dot-bin`, `use-hash-history`, `likec4-version` 등을 받고, 모든 입력은 선택이다. 기본은 `dist`에 사이트를 빌드한다.
- build 때 `index.html`을 `404.html`로 복사한다.

## Pages 배포(Publish your diagrams)
- Node.js 22.23.3 이상이 필요하다.
- 설정 > Pages에서 Source를 GitHub Actions로 두고, 예시 워크플로는 `configure-pages`의 `base_path`로 `--base`를 주고, `upload-pages-artifact`, `deploy-pages`로 올린다. 권한은 `contents: read`, `pages: write`, `id-token: write`.
- 예시는 `npx likec4@1.60.0 build`처럼 판을 고정한다. 새 판이 사이트를 예고 없이 바꾸지 않게 하려는 것이고, devDependencies에 있으면 잠금 파일이 판을 고정한다.
- 공식 Action은 묶인 CLI 판을 쓰므로 최신판보다 늦을 수 있다고 적는다. 그래서 가이드는 `npx`를 쓴다.
- `--base` 없이 하위 경로에 올리면 브라우저가 `/assets/...`를 요청해 빈 화면이 된다.
- `likec4 preview`는 모르는 경로에 늘 `index.html`로 답하므로, 호스트에 SPA 대체 경로가 있는지는 보여 주지 않는다.

## CI 검사(Validate your model in CI)
- 세 층: `likec4 validate`, `likec4 format --check`, Vitest와 모델 API로 쓴 팀 규칙.
- 예시 PR 워크플로는 `npx likec4 validate --max-warnings 0`, `npx likec4 format --check`, `npx vitest run`을 차례로 돌린다. 각 단계는 0이 아닌 종료 코드에서 작업을 실패시킨다.

## 내 생각
- 문서상 사이트 빌드와 검사는 다른 명령이다. CI에서 Pages에 올리기 전에 `validate`를 따로 돌려야 오류가 있는 모델을 막을 수 있다. `build`가 오류에서 실패하는지는 문서에 없으므로 이 판단은 문서만으로는 확정할 수 없다.

## 어디에 쓸까
- 이미 기대는 곳: aind ADR-0015(C4 그림은 LikeC4로 CI에서). 노트 링크 요청은 CleverAIFox/aind#117(ADR을 vault 노트에 바로 잇기, 0.9.1)에 댓글로 보냈다(2026-12-27 조사).
