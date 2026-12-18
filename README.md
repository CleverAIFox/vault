# vault

프로젝트를 시작할 때마다 처음부터 다시 배우지 않도록 원칙·결정·교훈·템플릿의 원본을 모아 두는 개인 소프트웨어 공학 지식 베이스.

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
| `just ship "docs: 무엇을 했나"` | 브랜치 생성 → 커밋 → PR → CI 통과 시 자동 병합 |
| `just sync` | 병합 뒤 main 최신화 |
| `just update` | 훅·액션 버전 최신화 |

main에는 직접 푸시할 수 없다. 모든 변경은 PR과 CI를 거친다. 저장소 설정은 `.github/ruleset.json`과 `scripts/github-settings.sh`에 코드로 남긴다.

## 구조

| 폴더 | 노트 종류(type) | 내용 |
| --- | --- | --- |
| 10-areas | area | SWEBOK 영역 허브 |
| 20-concepts | concept | 개념 |
| 30-decisions | decision | 결정(ADR) |
| 40-incidents | incident | 장애·회고(COE) |
| 50-sources | source | 자료 요약 |
| 60-journal | journal | 일지 |
| 70-projects | project | 프로젝트 허브 |
| 90-templates | — | 템플릿 |
| private | — | 공개 안 함(git 제외) |

## area 값(SWEBOK v4.0a)

requirements · architecture · design · construction · testing · operations · maintenance · configuration · management · process · methods · quality · security · practice · economics · computing · math · engineering

## 기여

1. 노트 하나에 개념 하나. 같은 내용은 복사하지 않고 링크한다.
2. 새 노트는 90-templates의 템플릿으로 만들고 머리 정보를 채운다.
3. 맨 위에 한 줄 요약. 줄글보다 짧은 목록.
4. 비밀값은 적지 않는다. 공개하면 안 되는 메모는 private/에.
5. 커밋은 `<종류>(<범위>): <요약>` (docs · chore · ci · build).

에이전트용 지침은 [AGENTS.md](AGENTS.md)에 있다.

## 라이선스

[CC BY 4.0](LICENSE). 출처를 밝히면 자유롭게 쓸 수 있다.
