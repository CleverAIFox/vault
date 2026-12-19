# 노트 스키마 v2

볼트 노트의 유형, 필드, 관계, 어휘 규칙이다. 기계용 원본은 [schema.yaml](schema.yaml)이고, 이 문서는 그 설명이다. 둘이 다르면 `schema.yaml`이 맞다. 결정의 이유는 [[볼트 온톨로지 v1]], [[도메인 축 추가]].

## 노트 입장 기준

새 노트를 만들기 전에 묻는다. **"나중에 이 결정을 다시 내리거나 남에게 설명할 때 이게 필요한가?"** 아니면 만들지 않는다. 자료는 결정이나 사고에 실제로 쓴 것만 source로 남긴다.

## 유형

| 번호 | 폴더 | 유형 | 내용 | 제텔카스텐 대응 |
| --- | --- | --- | --- | --- |
| 10 | 10-areas | area | SWEBOK 영역 허브 | 구조 노트 |
| 20 | 20-principles | principle | 원칙: 왜 이렇게 일하나 | 영구 노트 |
| 30 | 30-concepts | concept | 개념 | 영구 노트 |
| 40 | 40-decisions | decision | 볼트 자신의 결정, 다른 저장소 ADR 색인 | 영구 노트 |
| 50 | 50-incidents | incident | 사고와 교훈 | 영구 노트 |
| 60 | 60-sources | source | 판단에 쓴 자료 | 문헌 노트 |
| 70 | 70-projects | project | 프로젝트 허브 | 프로젝트 노트 |
| 80 | — | — | 다음 유형 자리 | — |
| 90 | 90-templates | — | 노트 템플릿(검사 대상 아님) | — |

노트의 `type`과 폴더는 일치해야 한다. `00-*` 파일은 볼트 전체의 안내라 검사하지 않는다.

## 필드

**모든 노트:** `type`, `created`(YYYY-MM-DD), `area`(아래 목록), `domain`(아래 목록), `tags`(아래 목록). 해당 값이 없으면 빈 목록 `[]`을 쓴다.

| 유형 | 필수 | 선택 |
| --- | --- | --- |
| area | — | derives_from |
| principle | — | derives_from, enforced_by |
| concept | — | derives_from |
| decision | status | derives_from, supersedes |
| incident | detected_by | project, prevented_by, derives_from |
| source | url, claim, checked | archive |
| project | repo, started, status | — |

표에 없는 필드는 쓰지 않는다.

- `status`(decision): proposed · accepted · rejected · deprecated · superseded
- `status`(project): active · paused · done
- `detected_by`: hook · ci · review · human
- `claim`: 그 자료가 뒷받침하는 주장 한 줄. 자기 말로 쓴다
- `checked`: 자료를 마지막으로 확인한 날짜. 노트를 다시 쓸 때 재확인한다
- `archive`: 결정에 결정적인 자료면 웹 아카이브 사본 주소

## 관계

값은 위키링크(`"[[노트]]"`) 또는 https 주소의 목록이다.

| 필드 | 뜻 |
| --- | --- |
| derives_from | 이 노트는 어느 사고·자료·결정에서 나왔나 |
| enforced_by | 이 원칙을 어느 실물(aind 파일, 검사)이 지키나 |
| supersedes | 어떤 결정을 대체했나 |
| project | 어느 프로젝트에서 생겼나 |
| prevented_by | 이 사고의 재발을 어느 검사가 막나 |

## 어휘

닫힌 목록만 쓴다. 목록에 없는 값이 필요하면 스키마 변경 절차를 거친다.

- **area:** README의 "area 값" 18개. 공학 지식 축(SWEBOK)
- **domain:** law · llm. 문제 영역 축. 마아트가 없어져도 참인 범용 지식만 둔다
- **tags:** company/amazon · company/google · company/microsoft · company/meta · company/apple · company/nvidia · company/tesla · company/netflix

## schema.org 대응

이름은 짧게 쓰고, 표준 어휘([[schema.org]])와의 대응만 적어 둔다.

| 볼트 필드 | schema.org |
| --- | --- |
| type | @type |
| created | dateCreated |
| area | about |
| domain | about |
| tags | keywords |
| status | creativeWorkStatus |
| derives_from | isBasedOn |
| project | isPartOf |
| url | url |
| repo | codeRepository |
| claim, checked, enforced_by, supersedes, prevented_by, detected_by, started, archive | 대응 없음 |

## 스키마 변경 절차

한 PR에 아래 셋을 함께 넣는다.

1. `40-decisions`에 결정 노트(왜 바꾸나)
2. `schema.yaml`과 이 문서 수정
3. 기존 노트 일괄 수정(파일 머리 정보만, 스크립트로)
