---
type: source
created: 2026-12-27
area: [configuration]
subject: [ccs/software-and-its-engineering]
tags: []
dc_type: Software
access: public
basis: claim
source_kind: official-docs
url: https://github.com/NousResearch/hermes-agent/blob/a6a7059/hermes_cli/default_plugins.py
creator: ["Nous Research"]
claim: Hermes Agent v1.0.8은 카탈로그의 기본 플러그인을 집마다 한 번만 깔고 켜며 config.yaml의 _default_plugins_installed에 기록하므로, 사용자가 지우거나 끈 기본 플러그인은 이후 업데이트가 다시 깔지 않는다. curator는 기본값으로 에이전트가 만든 Skill만 관리한다.
checked: 2026-12-27
---
# Hermes Agent 기본 플러그인과 curator

> 한 줄 요약: Hermes Agent v1.0.8(커밋 `a6a7059`)의 기본 플러그인 설치 규칙과 Skill 자동 정리(curator)를 소스와 저장소 안 문서로 확인한 노트.

## 출처
- Nous Research, GitHub NousResearch/hermes-agent, 커밋 `a6a7059`(v1.0.8). 2026-12-27에 읽은 파일:
  - `hermes_cli/default_plugins.py`(모듈 설명과 코드), `hermes_cli/plugins_cmd_remove.py`, `hermes_cli/curator.py`(명령과 도움말)
  - 같은 커밋의 문서 원본 `apps/docs/content/en/user-guide/features/built-in-plugins.md`, `curator.md`
  - `plugin-catalog/google.yaml`, `hermes-mobile-app-connector.yaml`, `qqbot.yaml`, `weixin.yaml`
- 공개 문서 사이트(https://hermes-agent.nousresearch.com/docs/)는 https://hermesagent.com/docs 로 옮겨진다(301). 사이트 쪽은 따로 읽지 않았고, 같은 커밋의 문서 원본을 읽었다.
- `agent/curator.py`(자동 정리의 실제 코드)는 읽지 않았다. curator의 동작은 문서 원본과 명령 도움말에 기댄다.

## 핵심
1. 기본 플러그인: 카탈로그에서 `default`가 표시되고 official·verified 등급인 항목이다. 집마다 카탈로그 고정 판으로 「한 번만」 깔고 켠다. 설치한 이름은 그 집의 config.yaml `_default_plugins_installed`에 남고, 이미 기록된 이름은 다시 깔지 않는다. 모듈 설명은 그래서 「기본 플러그인을 지우거나 끈 사용자는 이후 모든 업데이트에서 그 선택이 유지된다」고 적는다. 문서 원본(built-in-plugins)도 같은 내용을 적는다.
2. 실행 시점: 소스 설치와 `hermes update`의 끝, 첫 백엔드·게이트웨이 시작 전(Docker, Desktop, `hermes profile create`), CLI 시작 때. `security.allow_lazy_installs`를 끄면 아무것도 받지 않는다.
3. v1.0.8 카탈로그의 google, hermes-mobile-app-connector, qqbot, weixin은 모두 official 등급이고 `default`가 표시돼 있다(hermes-mobile-app-connector는 `true`, 나머지는 판 조건).
4. `hermes plugins remove`는 플러그인 폴더와 설치 기록, 설정의 흔적을 지운다. `_default_plugins_installed`는 건드리지 않으므로, 다시 깔지 않는 것은 1의 기록 덕이다(두 파일을 함께 읽은 해석).
5. curator: 에이전트가 만든 Skill의 사용 횟수를 세고, 기본값으로 14일 안 쓰면 stale, 30일이면 `~/.hermes/skills/.archive/`로 옮긴다. 7일(interval_hours 168)마다, 2시간 이상 쉬었을 때 돈다. 보조 모델로 Skill을 합치거나 고치는 단계(consolidate)는 기본값이 꺼져 있다. 묶음 Skill은 `curator.prune_builtins: true`일 때만, 허브에서 받은 Skill은 언제나 대상이 아니다. 스스로 지우지는 않고 보관만 한다.
6. 명령: `hermes curator status·run·pause·resume·pin·unpin·lock·unlock·archive·restore·prune·purge·backup·rollback·ledger` 등. `pause`는 다시 켤 때까지 멈춘다.

## 어디에 쓸까
- CleverAIFox/dotfiles ADR-0003(Hermes 기본 플러그인 제거와 Skill 자동 정리 정지). 「지우면 업데이트가 다시 깔지 않는다」는 핵심 1과 4, 「curator가 에이전트가 만든 Skill을 주기적으로 보관한다」는 핵심 5가 받친다. ADR의 「보조 모델로 … 검토·보관」은 consolidate가 기본값으로 꺼져 있다는 점(핵심 5)과 맞춰 볼 곳이다(확인 필요).
- [[Hermes Agent Skills]], [[Hermes Agent 설치]]
- #178
