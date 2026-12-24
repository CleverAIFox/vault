---
type: source
created: 2026-12-25
area: [configuration, practice]
subject: [ccs/information-systems, ccs/software-and-its-engineering]
tags: []
dc_type: Service
access: public
basis: claim
url: https://community.obsidian.md/plugins/
creator: ["Livan Kumar", "walkskyer", "Silvano Cerza", "joshuakto", "Vinzent", "Obsidian"]
part_of: []
claim: GitHub와 동기화하는 무료 Obsidian 플러그인 넷(Git Sync, Hybrid Git Sync, GitHub Gitless Sync, Fit)은 모두 모바일을 지원하지만 받기 전용 모드가 없고, 모바일에서 GitHub 쓰기 권한이 있는 인증을 요구한다.
checked: 2026-12-25
archive:
---
# Obsidian GitHub 동기화 플러그인 비교(2026-12)

> 한 줄 요약: GitHub API나 isomorphic-git으로 동기화하는 Obsidian 플러그인 넷과 obsidian-git을 버전, 인증, 받기 전용 모드, 동기화 시점, 라이선스, 내려받기 수, 커뮤니티 페이지 등급으로 비교했다.

## 출처
- 플러그인 저장소 넷: livan116/github-valut-sync(Git Sync), wk-obsidian/HybridGitSync(Hybrid Git Sync), silvanocerza/github-gitless-sync(GitHub Gitless Sync), joshuakto/fit(Fit). 2026-12-25에 `gh release list`, 저장소 루트의 `manifest.json`, README(`gh api .../readme`), 기본 브랜치 소스를 직접 읽었다. 소스는 이날 기본 브랜치 HEAD를 얕게 복제해 grep했다. 커밋은 Git Sync `1014ef2`, Hybrid Git Sync `b205658`, Gitless Sync `d63c6c1`, Fit `6ed10f7`이다. Fit만 릴리스 태그 `1.5.0`의 `main.ts`도 따로 읽었다.
- vinzent03/obsidian-git README. 2026-12-25에 읽었다(최신 릴리스 2.45.0).
- obsidianmd/obsidian-releases의 `community-plugin-stats.json`. 2026-12-25에 받았다. 이 파일의 마지막 커밋은 `673fe01`(2026-12-24T00:12:53Z)이다.
- Obsidian 커뮤니티 플러그인 페이지 `https://community.obsidian.md/plugins/<id>`. 2026-12-25에 다섯 플러그인의 페이지를 curl로 받아 HTML을 읽었다.

## 핵심 세 줄
1. 넷 모두 `isDesktopOnly: false`이고 GitHub에 쓰기 권한이 필요하다(OAuth `repo` 범위 또는 Contents 읽기·쓰기 토큰). 모바일에서 공개 저장소를 토큰 없이 읽는 방식은 어느 README에도 안내되어 있지 않다(Hybrid Git Sync의 데스크톱 경로는 설치된 git을 쓰므로 따로 확인하지 않았다).
2. 자동 동기화를 받기만 하도록 바꾸는 설정은 넷 모두 없다. Hybrid Git Sync에 수동 `Pull` 명령이 있을 뿐이다.
3. 앱을 백그라운드에서 다시 열 때(`visibilitychange`) 동기화하는 것은 Git Sync 하나다. 나머지는 시작할 때, 일정 주기, 파일을 바꿀 때 동기화한다.

## 비교표

| 항목 | Git Sync | Hybrid Git Sync | GitHub Gitless Sync | Fit |
| --- | --- | --- | --- | --- |
| manifest id | `git-obsi-sync` | `hybrid-git-sync` | `github-gitless-sync` | `fit` |
| 최신 릴리스(UTC) | 1.0.6, 2026-12-12 | 1.2.12, 2026-12-10 | 1.0.7, 2025-05-22 | 1.5.0, 2026-05-19(정식). 프리릴리스 1.6.0-beta.2, 2026-10-16 |
| isDesktopOnly | false | false | false | false |
| minAppVersion | 1.0.1 | 1.1.0 | 1.7.7 | 1.11.4 |
| 인증 | GitHub OAuth 기기 흐름, `scope=repo`. 토큰 직접 입력 칸 없음 | GitHub는 OAuth 기기 흐름(`SCOPE = 'repo'`)을 쓰거나 토큰을 직접 넣는다. GitLab·Gitea는 토큰 | fine-grained 토큰 필수, Contents 읽기·쓰기 | 개인 접근 토큰 필수. fine-grained는 Contents 읽기·쓰기, classic은 `repo` |
| 받기 전용 모드 | 없음 | 없음(수동 `Pull` 명령은 있음) | 없음 | 없음 |
| 동기화 시점 | 열 때(`onLayoutReady`), 편집 뒤 3초 쉼, 백그라운드로 갈 때 밀어 넣기, 돌아올 때 마지막 동기화 뒤 60초가 지났으면 받기(`visibilitychange`), 수동 | 시작 5초 뒤(기본 켬), 주기(기본 10분, 켬), 파일 바뀔 때(기본 켬), 네트워크 복구 때, 수동 | 수동(기본) 또는 주기(기본 1분) | 1.5.0은 주기(기본 5분, 자동 동기화 기본 꺼짐)와 수동. 열 때·저장 뒤 동기화는 기본 브랜치에만 있고 README는 "Coming soon"으로 적음 |
| 동작 방식 | isomorphic-git | 데스크톱은 설치된 git, 모바일은 REST API | GitHub REST API만 씀 | Octokit로 GitHub REST API |
| 라이선스 | MIT | MIT | AGPL-3.0 | MIT |
| 내려받기 수(stats 파일) | 20,754 | 2,209 | 22,590 | 69,825 |
| 커뮤니티 페이지 Health / Review | Excellent / Satisfactory | Excellent / Satisfactory | Good / Caution | Excellent / Satisfactory |

참고로 obsidian-git(`obsidian-git`)은 최신 릴리스 2.45.0(2026-12-18), `isDesktopOnly: false`, minAppVersion 1.13.0, MIT, 내려받기 3,663,629회, 페이지 등급은 Health Excellent / Review Caution이다.

## 저장소별 확인 사항

### Git Sync(livan116/github-valut-sync)
- 인증: `src/auth/github-device.ts`가 `scope=repo`로 기기 코드를 요청한다. 설정 탭(`src/ui/settings-tab.ts`)에는 계정 연결 버튼만 있고 토큰을 넣는 칸은 없다. README FAQ는 비공개 저장소를 만들고 푸시하는 데 필요한 최소 범위라서 `repo`를 쓴다고 설명한다.
- 저장소: 보관함 이름을 딴 비공개 저장소를 계정에 만든다(README "How It Works", `src/github/api.ts`의 `private: true`).
- 동기화 시점: README "Automatic Sync" 표와 `src/main.ts`가 같다. `visibilitychange`에서 숨겨지면 대기 중인 변경을 밀어 넣는다. 다시 보이면 `RESUME_SYNC_AFTER_MS = 60_000`이 지났을 때만 받는다.
- 받기 전용으로 바꾸는 설정이나 명령은 없다. 명령은 `Sync vault now` 하나다.

### Hybrid Git Sync(wk-obsidian/HybridGitSync)
- 인증: README "Quick Setup Guide"는 `repo` 읽기·쓰기 범위의 개인 접근 토큰을 만들라고 한다. 소스에는 GitHub OAuth 기기 흐름도 있다(`src/auth/github-oauth.ts`, `src/settings.ts`의 `startOAuthFlow`). 토큰 직접 입력은 GitHub가 아닌 제공자이거나 아직 연결하지 않았을 때 보인다.
- 동기화 시점(`src/settings.ts` 기본값, `src/main.ts`): `syncOnStartup: true`(5초 뒤), `autoSync: true`에 `autoSyncInterval: 10`(분), `syncOnFileChange: true`(modify·create·delete·rename), 네트워크가 돌아오면 동기화. `visibilitychange`는 쓰지 않는다.
- 명령에 `Pull`, `Push`가 따로 있지만, 자동 동기화를 받기만으로 제한하는 설정은 없다.

### GitHub Gitless Sync(silvanocerza/github-gitless-sync)
- 인증: README "Token"은 fine-grained 토큰을 필수로 하고 Contents를 읽기·쓰기로 두라고 한다. 토큰, 소유자, 저장소, 브랜치 중 하나라도 비면 동기화하지 않는다.
- 동기화 시점: `syncStrategy`가 `"manual"`(기본) 또는 `"interval"`이고 `syncInterval` 기본은 1분이다(`src/settings/settings.ts`). 시작이나 복귀 때 동기화하는 코드는 찾지 못했다.
- 첫 동기화는 원격 저장소나 보관함 중 한쪽이 완전히 비어 있어야 된다(README "First sync").
- 최신 릴리스는 1.0.7(2025-05-22)이다. 기본 브랜치에는 2026-12-06에도 푸시가 있었다.
- README "FAQs"는 다른 git 플러그인이 모바일에서 불안정한 이유로 isomorphic-git 의존을 든다.

### Fit(joshuakto/fit)
- 인증: README "Setup" 1단계가 개인 접근 토큰을 요구한다. OAuth 코드는 찾지 못했다.
- 동기화 시점: 태그 1.5.0의 `main.ts`에는 `autoSync`(`"on" | "off" | "muted" | "remind"`, 기본 `"off"`)와 `checkEveryXMinutes`(기본 5)뿐이다. `"remind"`는 원격 변경을 확인해 받으라고 알리기만 하고 받지는 않는다. 기본 브랜치의 `src/fitSettings.ts`에는 `syncOnSave`, `syncOnOpen`(둘 다 기본 false)이 더 있다. README는 이 둘을 "Coming soon"으로 적는다.
- README는 아직 베타이니 쓰기 전에 보관함을 백업하라고 적는다.
- `.obsidian/`은 동기화하지 않는다(README "What gets synced").

## obsidian-git README의 모바일 안내
- 맨 위 "Documentation" 절이 모바일 사용자에게 매우 불안정하다고 경고하고 "Mobile Support (Experimental)" 절로 보낸다.
- 그 절에서 저자는 모바일 구현이 매우 불안정해 모바일에서 쓰기를 권하지 않는다고 적는다. 모바일에서는 isomorphic-git으로 돌고, Android·iOS에서 플러그인이 설치된 git을 부를 수 없다고 설명한다. 대안으로 별도 앱 GitSync를 소개한다.
- 기능 제한: SSH 인증 없음, 메모리 때문에 저장소 크기 제한, rebase 병합 전략 없음, 서브모듈 없음.
- "Performance Caveats": 기기 메모리에 따라 clone·pull 때 앱이 꺼지거나, 버퍼 오버플로가 나거나, 끝나지 않을 수 있다. 저자는 고칠 방법을 모른다고 적는다.
- "Desktop Notes"의 "Community scorecard"는 셸 실행과 파일 시스템 직접 접근 경고가 Review 등급을 낮춘다고 설명한다.

## 커뮤니티 플러그인 페이지(Scorecard)
- 페이지는 서버에서 그려져 와서 curl로 본문을 읽을 수 있었다. 탭은 Overview, Scorecard, Updates 셋이다.
- 옆 칸에 Health와 Review 등급이 있다. 이번에 본 값은 Excellent, Good, Satisfactory, Caution이다. 그 아래 Details에 현재 버전, 마지막 갱신, 만든 때, 릴리스 수, 내려받기 수, 호환 Obsidian 버전, 플랫폼, 라이선스가 나온다.
- 별점이나 사용자 평점은 HTML 어디에도 없었다("rating"과 "star"는 README 본문에서만 나왔다).
- Scorecard 탭의 세부 항목은 받은 HTML에 없다. 탭을 누를 때 서버 액션으로 불러오는 것으로 보여 읽지 못했다(**확인 필요**).

## 이슈의 기록과 다른 점
- Hybrid Git Sync: 이슈는 "토큰 필수"로 적었다. 오늘 소스를 보면 GitHub는 OAuth 기기 흐름(`repo` 범위)으로도 연결된다. 직접 만든 토큰이 꼭 필요한 것은 GitHub가 아닌 제공자를 쓸 때다. README는 여전히 토큰을 만들라고만 안내한다.
- Fit: 이슈의 1.5.0은 최신 정식 릴리스와 같다. 그 뒤 프리릴리스 1.6.0-beta.2(2026-10-16)가 나왔다.
- GitHub Gitless Sync: "2025-05-22 뒤 릴리스 없음"은 맞다. 다만 기본 브랜치에는 2026-12-06에도 푸시가 있었다.
- Git Sync의 1.0.6, OAuth `repo` 범위, 받기 전용 없음, `visibilitychange` 동기화는 이슈 기록과 같다.

## 내 생각
- dotfiles#12의 비교 기준에서 "받기만 하도록 설정", "공개 저장소를 토큰 없이 읽기", "열 때와 백그라운드에서 돌아올 때 동기화"를 모두 채우는 플러그인은 없었다. 2026-12-24 결정("기존 플러그인은 맞는 것이 없어" 직접 만든다, dotfiles#12 댓글)과 vault#66, `tools/readonly-sync/`의 근거가 이 비교다.
- 쓰기 범위를 주지 않으려면 GET만 보내는 읽기 전용 플러그인이 맞다. 이 넷은 모두 `repo` 또는 Contents 쓰기를 요구한다.

## 어디에 쓸까
- 아직 vault에 이 주제의 노트가 없다. 읽기 전용 동기화 결정 노트가 생기면 근거로 링크한다.
