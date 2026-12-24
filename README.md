# vault

원칙·결정·교훈을 모은 개인 소프트웨어 공학 지식 베이스

주제 분류는 SWEBOK v4.0a 영역을 쓴다. Obsidian 볼트로 열어 쓴다.

## 설치

```sh
gh repo clone CleverAIFox/vault
cd vault
just setup
```

`just setup`은 커밋 전·커밋 메시지 훅을 설치한다.

## 사용법

| 명령 | 하는 일 |
| --- | --- |
| `just check` | 커밋 전 검사 전체 실행 |
| `just ship "docs: 무엇을 했나"` | 브랜치 생성 → 커밋 → PR → CI 통과 시 자동 병합 |
| `just sync` | 병합 뒤 main 최신화, 지워진 브랜치 정리 |

main에는 직접 푸시할 수 없다. 모든 변경은 PR과 CI를 거친다. 저장소 설정, 훅, CI는 [aind](https://github.com/CleverAIFox/aind) 템플릿에서 오고 `uvx copier update`(또는 Renovate PR)로 갱신된다.

## 구조

| 폴더 | 노트 유형(type) | 내용 |
| --- | --- | --- |
| 10-areas | area | SWEBOK 영역 허브 |
| 20-principles | principle | 원칙 |
| 30-concepts | concept | 개념 |
| 40-decisions | decision | 결정, 다른 저장소 ADR 색인 |
| 50-incidents | incident | 사고와 교훈 |
| 60-sources | source | 판단에 쓴 자료 |
| 70-projects | project | 프로젝트 허브 |
| 90-templates | — | 노트 템플릿 |

시작점은 [00-map](00-map.md), 노트 규칙은 [00-schema](00-schema.md)와 [schema.yaml](schema.yaml)이다.

## area 값(SWEBOK v4.0a)

requirements · architecture · design · construction · testing · operations · maintenance · configuration · management · process · methods · quality · security · practice · economics · computing · math · engineering

## 기여

1. 노트 하나에 개념 하나. 같은 내용은 복사하지 않고 링크한다.
2. 새 노트는 90-templates의 템플릿으로 만들고 머리 정보를 [00-schema](00-schema.md)대로 채운다.
3. 맨 위에 한 줄 요약. 줄글보다 짧은 목록.
4. 비밀값은 적지 않는다.
5. 커밋은 `<종류>(<범위>): <요약>` (docs · chore · ci · build).

에이전트용 지침은 [AGENTS.md](AGENTS.md)(공통 규칙)와 [PROJECT.md](PROJECT.md)(vault 맥락)에 있다.

## 라이선스

[CC BY 4.0](LICENSE). 출처를 밝히면 자유롭게 쓸 수 있다.

단, `tools/readonly-sync/`(Obsidian 읽기 전용 동기화 플러그인)의 코드는 [MIT](tools/readonly-sync/LICENSE)다.
