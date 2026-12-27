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

## 토큰(권장)

토큰을 넣기를 권한다. 토큰 없이도 공개 저장소를 읽지만, 토큰 없는 API 요청은 같은 IP 주소에서 시간당 60회로 묶인다(GitHub 문서 "Rate limits for the REST API", vault 자료 노트 [「GitHub REST 요청 한도와 파일 목록 한도」](../../60-sources/GitHub%20REST%20%EC%9A%94%EC%B2%AD%20%ED%95%9C%EB%8F%84%EC%99%80%20%ED%8C%8C%EC%9D%BC%20%EB%AA%A9%EB%A1%9D%20%ED%95%9C%EB%8F%84.md)). 동기화 한 번에 API를 많아야 2회 쓰니 혼자서는 넉넉하지만, 같은 공유기를 쓰는 다른 기기·프로그램과 한도를 나눈다. 토큰을 쓰면 시간당 5,000회다. 파일 본문은 `raw.githubusercontent.com`에서 받고 토큰을 보내지 않는다.

### 만드는 순서(fine-grained, 공개 저장소 읽기 전용, 만료 1년)

GitHub 문서 "Managing your personal access tokens"(2026-12-25 확인)의 화면 이름을 따른다.

1. GitHub 오른쪽 위 프로필 사진 → **Settings**
2. 왼쪽 메뉴 **Developer settings** → **Personal access tokens** → **Fine-grained tokens**
3. **Generate new token**
4. **Token name**: `vault-readonly-sync`(기기 이름을 붙여도 된다)
5. **Expiration**: 1년 뒤 날짜(**Custom**에서 고르거나 366일 이하 기간)
6. **Description**(선택): `Obsidian 읽기 전용 동기화`
7. **Resource owner**: 자기 계정
8. **Repository access**: **Public repositories**(공개 저장소 읽기 전용). 이 항목 이름은 문서에 없어 화면에서 확인한다(「확인 필요」). 문서는 "토큰은 늘 모든 공개 저장소의 읽기 전용 권한을 가진다"고 적는다.
9. **Permissions**: 아무것도 더하지 않는다
10. **Generate token** → 나온 토큰을 복사한다.

같은 설정을 미리 채운 주소(문서의 URL 매개변수 기능): `https://github.com/settings/personal-access-tokens/new?name=vault-readonly-sync&description=Obsidian+readonly+sync&expires_in=365`

### 넣기와 만료

- Obsidian 설정 → 커뮤니티 플러그인 → Vault Readonly Sync → **GitHub 토큰**에 붙여 넣는다. 토큰은 Obsidian의 비밀 저장소(`app.secretStorage`)에만 저장되고, 플러그인 설정 파일(`data.json`)이나 보관함 파일에는 쓰이지 않는다. 토큰은 `api.github.com` 요청에만 붙는다.
- 기기마다 따로 넣는다. 비밀 저장소는 기기 밖으로 동기화되지 않는다고 가정하고 쓴다(Obsidian 문서에서 확인하지 못함, 「확인 필요」).
- 토큰이 없거나, 만료되거나 거부되면(401, 403 Bad credentials) 토큰 없이 읽는다. 거부되면 알림을 띄운다. 만료 전에 새 토큰을 만들어 바꿔 넣는다.

## 개발

```sh
cd tools/readonly-sync
npm ci
npm run check   # 형식 검사, 시험, 빌드
```

빌드 결과 `main.js`는 커밋하지 않는다. 릴리스: `manifest.json`과 `package.json`의 `version`을 올려 병합한 뒤, 저장소 맨 위에서 `just release-sync`를 실행한다. 레시피가 검사하고 같은 이름의 태그(예: `0.1.0`)를 만들어 올리면, 워크플로가 릴리스를 만들고 레시피가 `main.js`와 `manifest.json`이 붙었는지 확인한다. 태그를 손으로 푸시하지 않는다.

## 라이선스

이 폴더(`tools/readonly-sync/`)의 코드는 [MIT](LICENSE)다. 저장소의 나머지(노트)는 저장소 맨 위 [LICENSE](../../LICENSE)의 CC BY 4.0이다. Creative Commons는 소프트웨어에 CC 라이선스를 쓰지 말라고 권한다.
