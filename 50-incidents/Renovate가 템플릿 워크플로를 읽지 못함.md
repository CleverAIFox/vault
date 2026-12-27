---
type: incident
created: 2026-12-27
area: [configuration, maintenance]
subject: [ccs/software-and-its-engineering]
tags: []
detected_by: ci
project: []
prevented_by: ["https://github.com/CleverAIFox/aind/pull/103"]
derives_from: []
---
# Renovate가 템플릿 워크플로를 읽지 못함

> 한 줄 요약: Renovate PR CleverAIFox/aind#102(node 24 → 26)가 aind 자신의 워크플로만 바꾸고 같은 내용의 템플릿 워크플로는 바꾸지 않아 python 검사가 실패했다. 템플릿 워크플로 일곱 개 가운데 `ci.yml`만 Renovate가 읽고 있었다.

## 무슨 일이 있었나(시간순)
- 2026-12-26: aind#102가 `.github/workflows/c4-pages.yml`만 바꿨다. 두 파일이 같은지 보는 시험 `test_c4_pages_workflow`가 실패했다.
- 같은 날 aind#103으로 고쳤다.

## 영향
- 템플릿 워크플로 여섯 개의 액션 판이 의존성 갱신에서 조용히 빠져 있었다. 언제부터인지는 기록에 없다(「확인 필요」).

## 원인(왜 다섯 번)
1. 왜 한쪽만 바뀌었나: Renovate가 템플릿 쪽 파일을 찾지 못했다.
2. 왜 못 찾았나: github-actions 관리자의 기본 패턴은 이름이 `.yml`로 끝나야 하는데, 템플릿 파일 이름은 `{% if kind == 'code' %}c4-pages.yml{% endif %}`처럼 Jinja 조건이나 `.jinja`로 끝난다. 정규식 관리자(`# renovate:` 주석)도 같은 이유로 못 읽었다(aind#103).
3. 왜 늦게 알았나: 두 파일이 같아야 하는 것은 `c4-pages`뿐이라 그 갱신이 왔을 때에야 시험이 걸렸다. 나머지 여섯 개는 걸릴 시험이 없었다.

## 재발 방지
| 할 일 | 종류(장치·습관·문서) | 끝났나 |
| --- | --- | --- |
| `managerFilePatterns`에 Jinja 이름 패턴을 더함(aind#103) | 장치 | 끝남 |
| 시험 `test_renovate_reads_template_workflows`: 패턴이 `template/.github/workflows/`의 모든 파일에 걸린다(aind#103) | 장치 | 끝남 |

## 배운 것
- 도구가 파일을 이름으로 찾는다면, 템플릿 이름 규칙(Jinja 조건, `.jinja`)이 그 도구에서 빠지지 않는지 시험한다.
