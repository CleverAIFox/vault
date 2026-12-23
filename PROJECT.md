# PROJECT.md

vault의 맥락이다. 에이전트는 [AGENTS.md](AGENTS.md)의 공통 규칙과 함께 이 파일을 읽는다.

이 파일은 프로젝트가 소유한다. 템플릿 갱신 때 덮어쓰지 않는다. 모든 저장소에 맞는 규칙은 여기가 아니라 aind 템플릿의 AGENTS.md에 올린다.

## 목적

원칙·결정·교훈을 모은 개인 소프트웨어 공학 지식 베이스

이 저장소는 사람의 지식 베이스다. 구조와 규칙은 [README.md](README.md)를 따른다.

## 용어

노트 유형(area, principle, concept, decision, incident, source, project)과 필드의 뜻은 [00-schema.md](00-schema.md)에 있다.

## 구조

- 폴더와 번호 규칙: [README.md](README.md), [00-schema.md](00-schema.md)
- 노트 템플릿: `90-templates/`
- 스키마(기계용): [schema.yaml](schema.yaml)

## 이 저장소만의 규칙

- 새 노트는 `90-templates`의 해당 템플릿 형식을 그대로 따르고 머리 정보를 [00-schema.md](00-schema.md)대로 채운다.
- area·subject·tags 값은 [schema.yaml](schema.yaml)의 어휘 목록에서만 쓴다.
- 노트를 만들기 전에 00-schema.md의 노트 입장 기준을 확인한다.
- 만들기 전에 같은 주제의 노트가 있는지 검색한다. 있으면 그 노트를 고치거나 링크한다.
