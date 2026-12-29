# 노트 스키마 v3

볼트 노트의 유형, 필드, 관계, 어휘 규칙이다. 기계용 원본은 [schema.yaml](schema.yaml)이고, 이 문서는 그 설명이다. 둘이 다르면 `schema.yaml`이 맞다. 결정의 이유는 [[볼트 온톨로지 v1]], [[볼트 스키마 v3]].

## 노트 입장 기준

새 노트를 만들기 전에 묻는다. **"나중에 이 결정을 다시 내리거나 남에게 설명할 때 이게 필요한가?"** 아니면 만들지 않는다. 자료는 결정이나 사고에 실제로 쓴 것만 source로 남긴다.

## 유형

| 번호 | 폴더 | 유형 | 내용 | 제텔카스텐 대응 |
| --- | --- | --- | --- | --- |
| 10 | 10-areas | area | SWEBOK 영역 허브 | 구조 노트 |
| 20 | 20-principles | principle | 원칙: 왜 이렇게 일하나 | 영구 노트 |
| 30 | 30-concepts | concept | 개념(SKOS 개념) | 영구 노트 |
| 40 | 40-decisions | decision | 볼트 자신의 결정, 다른 저장소 ADR 색인 | 영구 노트 |
| 50 | 50-incidents | incident | 사고와 교훈 | 영구 노트 |
| 60 | 60-sources | source | 판단에 쓴 자료 | 문헌 노트 |
| 70 | 70-projects | project | 프로젝트 허브 | 프로젝트 노트 |
| 80 | — | — | 다음 유형 자리 | — |
| 90 | 90-templates | — | 노트 템플릿(검사 대상 아님) | — |

노트의 `type`과 폴더는 일치해야 한다. `00-*` 파일은 볼트 전체의 안내라 검사하지 않는다.

## 필드

**모든 노트:** `type`, `created`(YYYY-MM-DD), `area`(아래 목록), `subject`(아래 목록), `tags`(아래 목록). 해당 값이 없으면 빈 목록 `[]`을 쓴다.

| 유형 | 필수 | 선택 | 조건 |
| --- | --- | --- | --- |
| area | — | derives_from | — |
| principle | — | derives_from, enforced_by | — |
| concept | — | alt_labels, en_label, definition, scope_note, broader_generic, broader_partitive, broader_instantial, no_broader, related, prerequisites, derives_from | 위계 순환 금지 |
| decision | status, derives_from | supersedes | derives_from에 주장 근거 자료가 하나 이상 |
| incident | detected_by | project, prevented_by, derives_from | — |
| source | dc_type, access, basis, source_kind, url, claim | creator, part_of, checked, archive | basis가 claim이면 checked 필수 |
| project | repo, started, status | — | — |

표에 없는 필드는 쓰지 않는다.

- `status`(decision): proposed · accepted · rejected · deprecated · superseded
- `status`(project): active · paused · done
- `detected_by`: hook · ci · review · human

### 개념

개념 노트는 [[W3C SKOS]]의 개념(skos:Concept) 하나다.

| 필드 | SKOS | 뜻 |
| --- | --- | --- |
| (노트 이름) | skos:prefLabel | 대표 이름(한국어). 뜻이 갈리면 괄호 한정어를 붙인다. 예: `청크(RAG)` |
| alt_labels | skos:altLabel | 다른 이름, 옛 이름, 약어. 글 목록 |
| en_label | skos:prefLabel@en | 영어 대표 이름 |
| definition | skos:definition | 정의 한 문장. 아래 정의 형식을 따른다 |
| scope_note | skos:scopeNote | 쓰는 범위, 헷갈리는 경우 |
| broader_generic | skos:broader (BTG) | 종류 관계: 이 개념은 상위 개념의 한 종류다 |
| broader_partitive | skos:broader (BTP) | 부분 관계: 이 개념은 상위 개념의 한 부분이다 |
| broader_instantial | skos:broader (BTI) | 사례 관계: 이 개념은 상위 개념의 한 사례다 |
| no_broader | — | 「상위 없음」의 까닭(글 하나). 상위 개념(broader_*)이 없을 때만 쓴다 |
| related | skos:related | 위계가 아닌 연관 |
| prerequisites | — | 먼저 알아야 하는 개념(학습 순서) |
| derives_from | prov:wasDerivedFrom | 정의 근거. **선택**이다 |

- **위계는 종류별로 둔다.** [[ANSI·NISO Z39.19]] 8.3절의 BTG·BTP·BTI를 따른다. 표준은 세 관계를 논리적으로 다르고 서로 배타적인 경우로 보므로 하나로 뭉치지 않는다. 같은 위계를 두는 국제표준은 [[ISO 25964-1]]이다.
- **모든 개념 노트는 부모를 적는다.** 상위 개념(broader_*)을 적거나, 근거 있는 부모가 없으면 `no_broader`에 까닭을 적는다. 뼈대(맨 위 개념과 중간 개념)는 [00-hierarchy.md](00-hierarchy.md)에 있다([[개념 위계 뼈대와 상위 없음]]).
- **위계는 순환하지 않는다.** 세 위계 필드를 한 그래프로 보고 검사기가 순환을 막는다(`acyclic`).
- **대표 이름은 겹치지 않는다.** 노트 이름과 `alt_labels`가 다른 노트의 이름과 겹치면 검사기가 막는다(`unique_labels`). 대소문자·공백·하이픈·밑줄·가운뎃점은 무시하고 비교한다.
- **정의 형식:** [[ISO 704]]의 내포 정의. "구별 특성 + 상위 개념" 한 문장으로 쓴다. 예: "평면을 칸으로 나눠 칸마다 점 개수를 색으로 나타내는 **겹침 처리 기법**." 상위 개념은 broader_generic이 가리키는 개념과 맞춘다.
- 위계 링크는 개념 노트만 가리킬 수 있다(`target_types`).

### 결정

- `derives_from`에 `basis: claim`인 자료 노트가 하나 이상 있어야 한다(`require_link_where`). 근거 없는 결정을 막는다.
- `supersedes`는 결정 노트만 가리킨다. 대체된 결정은 `status: superseded`로 바꾼다.

### 자료

자료 노트 하나는 자료 하나를 가리킨다. 근거는 두 종류다.

| basis | 뜻 | checked |
| --- | --- | --- |
| claim | 주장 근거. 결정·사고에서 "이 자료가 이렇게 말한다"고 기대는 자료 | 필수 |
| definition | 정의 근거. 개념의 정의를 빌려 온 표준 용어집 | 선택 |

| 필드 | 표준 대응 | 뜻 |
| --- | --- | --- |
| dc_type | dcterms:type ([[DCMI Type]]) | 자료 종류. Collection · Dataset · Event · Image · InteractiveResource · MovingImage · PhysicalObject · Service · Software · Sound · StillImage · Text |
| access | — | **원본 자료**에 접근할 수 있는 조건. 노트의 공개 여부가 아니다(노트는 저장소와 함께 모두 공개다). public: 원본을 누구나 무료로 읽을 수 있다 · restricted: 원본을 읽으려면 구독·구매·로그인이 필요하다 |
| basis | — | claim · definition(위 표) |
| source_kind | — | 자료의 품질 종류(아래 표). [「자료 고르기」](docs/guides/notes.md#자료-고르기)를 따른다 |
| url | dcterms:identifier | 자료 주소. 판본이 따로 있으면 최신판 주소 |
| creator | dcterms:creator | 저자·기관. 글 목록 |
| part_of | dcterms:isPartOf | 상위 묶음(Collection 자료 노트) |
| claim | — | 그 자료가 뒷받침하는 주장 한 줄. 자기 말로 쓴다 |
| checked | — | 그 자료의 **최신본**을 보고 주장을 확인한 날짜. 다시 확인하면 갱신한다. 옛 판본을 보고 근거를 탓하는 일을 막는다 |

| source_kind | 뜻 | 쓰는 범위 |
| --- | --- | --- |
| law | 법령·판례·행정규칙 원문 | 법 판단의 근거 |
| standard | 표준 기구나 표준 문서(ISO, W3C, IETF RFC, NIST 등) | 정의와 요건의 근거 |
| peer-reviewed | 심사를 거쳐 실린 논문·책(학술지, 학회 본 논문, Findings, 워크숍 논문) | 효과와 개념의 근거. 워크숍 논문이면 본문에 적는다 |
| preprint | 심사 전 논문 | 이것만으로 중요한 결정을 받치지 않는다 |
| official-docs | 제품·서비스·기관의 공식 문서와 소스 | 그 제품의 동작 |
| originator | 실무자 원전(그 개념을 만든 사람의 글) | 그 개념의 원래 뜻 |
| book | 저자나 출판사가 무료로 공개한 책(교과서·입문서)으로 심사 받은 논문이 아닌 것 | 개념의 설명. 이것으로 쓴 개념 노트는 정의 줄에 「설명에서 정리함」을 적는다(사용자 결정, [vault#36](https://github.com/CleverAIFox/vault/issues/36#issuecomment-8171164987)) |
| vendor | 회사 소개·제품 발표·요금 쪽 | 그 회사 제품의 사실(값, 사양)에만. 개념의 정의나 효과의 근거로 쓰지 않는다 |
| archive | — | 결정에 결정적인 자료면 웹 아카이브 사본 주소 |

- **교안은 기록하지 않는다.** 교안에서 뽑은 개념만 개념 노트가 된다. 교안 원문·그림·코드·목록은 넣지 않는다(저작권).
- **교안 지도(Collection) 노트는 만들지 않는다.** 교안 묶음은 자료 노트가 아니다. 개념 노트 본문의 출처에 교안 파일 이름과 쪽만 적는다.
- 자료 노트가 가리키는 단위는 [[IFLA LRM]]의 층 구분을 따른다. 판이 바뀌는 자료(표준, 문서)는 판본과 상관없는 저작 하나를 노트로 두고, `checked`로 어느 시점의 최신판을 봤는지 남긴다.

## 관계

값은 위키링크(`"[[노트]]"`) 또는 https 주소의 목록이다. `target_types`가 있는 필드는 그 유형의 노트만 가리킬 수 있다.

| 필드 | 대응 | 뜻 |
| --- | --- | --- |
| derives_from | prov:wasDerivedFrom ([[PROV-O]]) | 이 노트는 어느 사고·자료·결정에서 나왔나 |
| enforced_by | — | 이 원칙을 어느 실물(aind 파일, 검사)이 지키나 |
| supersedes | dcterms:replaces | 어떤 결정을 대체했나(결정만) |
| project | dcterms:isPartOf | 어느 프로젝트에서 생겼나(프로젝트만) |
| prevented_by | — | 이 사고의 재발을 어느 검사가 막나 |

## 어휘

닫힌 목록만 쓴다. 목록에 없는 값이 필요하면 스키마 변경 절차를 거친다.

- **area:** README의 "area 값" 18개. 공학 지식 축(SWEBOK)
- **subject:** 주제축. [[ACM CCS 2012]] 최상위 13개를 `ccs/` 뒤에 소문자·하이픈으로 쓴다. CCS로 나누기 어려운 주제만 `local/`로 둔다(지금은 `local/law`). 마아트가 없어져도 참인 범용 지식만 둔다

| subject | ACM CCS 최상위 |
| --- | --- |
| ccs/general-and-reference | General and reference |
| ccs/hardware | Hardware |
| ccs/computer-systems-organization | Computer systems organization |
| ccs/networks | Networks |
| ccs/software-and-its-engineering | Software and its engineering |
| ccs/theory-of-computation | Theory of computation |
| ccs/mathematics-of-computing | Mathematics of computing |
| ccs/information-systems | Information systems |
| ccs/security-and-privacy | Security and privacy |
| ccs/human-centered-computing | Human-centered computing |
| ccs/computing-methodologies | Computing methodologies |
| ccs/applied-computing | Applied computing |
| ccs/social-and-professional-topics | Social and professional topics |
| local/law | — |

- **tags:** company/amazon · company/google · company/microsoft · company/meta · company/apple · company/nvidia · company/tesla · company/netflix

## 공통 필드의 표준 대응

| 볼트 필드 | 대응 |
| --- | --- |
| type | rdf:type |
| created | dcterms:created |
| area | dcterms:subject |
| subject | dcterms:subject |
| tags | schema:keywords ([[schema.org]]) |
| status | schema:creativeWorkStatus |
| repo | schema:codeRepository |
| detected_by, started | 대응 없음 |

## 스키마 변경 절차

한 PR에 아래 셋을 함께 넣는다.

1. `40-decisions`에 결정 노트(왜 바꾸나)
2. `schema.yaml`과 이 문서 수정
3. 기존 노트 일괄 수정(파일 머리 정보만, 스크립트로)
