# readonly-sync

GitHub 저장소(기본: `CleverAIFox/vault`의 `main`)를 Obsidian 보관함으로 **받기만** 하는 플러그인이다. Mac, iPhone, Android에서 vault를 읽기 위해 만들었다. 설계와 확인 근거는 CleverAIFox/vault#66에 있다.

## 하는 일

- 동기화 시점: 앱을 열 때, 백그라운드에서 돌아올 때, Mac 창이 활성화될 때, 리본 아이콘이나 명령 "지금 동기화". 주기 동기화는 없다. 이벤트가 몰리면 30초 안의 이벤트는 하나로 친다.
- 최신 커밋 SHA가 마지막으로 받은 것과 같으면 아무것도 받지 않는다. 다르면 파일 목록(git tree)을 받아 기기에 기록한 목록과 비교하고, 바뀐 파일만 받는다.
- 원격에서 지워진 파일은 지운다. 이 플러그인이 받은 파일만 지우고, 보관함에서 직접 만든 파일은 건드리지 않는다. 내용이 같은 채 이름만 바뀐 파일은 내려받지 않고 옮긴다.
- 기본으로 받는 것: `.md`, `.canvas`, 그림, PDF. 점(.)으로 시작하는 경로와 `tools/`는 받지 않는다.
- **GitHub에 쓰지 않는다.** HTTP 요청은 GET만 보낸다(`test/safety.test.ts`가 확인한다).
- 받은 파일을 보관함에서 고쳐도 GitHub로 가지 않고, 원격에서 그 파일이 바뀌면 덮어쓴다. `~/dev/vault`(작업용)와 다른 보관함에서 쓴다.

## 설치(Mac, iPhone, Android)

1. 읽기용 새 보관함을 만든다(작업용 저장소 폴더를 열지 않는다).
2. 커뮤니티 플러그인 BRAT을 설치하고 켠다.
3. BRAT에서 "Add beta plugin"으로 `CleverAIFox/vault`를 추가한다. BRAT이 이 저장소의 최신 릴리스에서 `main.js`, `manifest.json`을 받는다.
4. "Vault Readonly Sync"를 켠다. 첫 동기화에서 모든 노트를 받는다.

Obsidian 1.11.4 이상이 필요하다(비밀 저장소 API).

## 토큰(선택)

토큰 없이도 공개 저장소를 읽는다. 비인증 API 한도는 시간당 60회이고 동기화 한 번에 많아야 2회 쓴다. 파일 본문은 `raw.githubusercontent.com`에서 받는다.

토큰을 쓰려면:
- GitHub에서 fine-grained 토큰을 만든다. 저장소 접근은 공개 저장소 읽기 전용, 만료는 1년이다.
- 플러그인 설정의 "GitHub 토큰"에 넣는다. 토큰은 Obsidian의 비밀 저장소(`app.secretStorage`)에만 저장되고, 플러그인 설정 파일(`data.json`)이나 보관함 파일에는 쓰이지 않는다. 토큰은 `api.github.com` 요청에만 붙는다.
- 토큰이 만료되거나 거부되면(401, 403 Bad credentials) 토큰 없이 다시 읽고 알림을 띄운다.

## 개발

```sh
cd tools/readonly-sync
npm ci
npm run check   # 형식 검사, 시험, 빌드
```

빌드 결과 `main.js`는 커밋하지 않는다. 릴리스: `manifest.json`과 `package.json`의 `version`을 올리고 병합한 뒤 같은 이름의 태그(예: `0.1.0`)를 푸시하면 워크플로가 릴리스를 만든다.

## 라이선스

이 폴더(`tools/readonly-sync/`)의 코드는 [MIT](LICENSE)다. 저장소의 나머지(노트)는 저장소 맨 위 [LICENSE](../../LICENSE)의 CC BY 4.0이다. Creative Commons는 소프트웨어에 CC 라이선스를 쓰지 말라고 권한다.
